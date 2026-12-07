// La fenêtre web de Me : charge l'app (Resources/web/index.html) à l'adresse me://app/,
// et fait le lien JS ↔ macOS (window.webkit.messageHandlers.meMac côté JS).
import AppKit
import WebKit
import UniformTypeIdentifiers

final class WebController: NSObject, WKNavigationDelegate, WKUIDelegate {
    let webView: WKWebView
    let native: Native
    private let bridge = Bridge()

    init(app: AppDelegate) {
        native = Native(app: app)
        let cfg = WKWebViewConfiguration()
        let root = Bundle.main.resourceURL!.appendingPathComponent("web", isDirectory: true)
        cfg.setURLSchemeHandler(BundleSchemeHandler(root: root), forURLScheme: "me")
        cfg.websiteDataStore = .default()   // localStorage conservé entre les lancements
        cfg.preferences.javaScriptCanOpenWindowsAutomatically = false
        cfg.applicationNameForUserAgent = "Version/18.0 Safari/605.1.15 MeMac/1.0"
        cfg.userContentController.addScriptMessageHandler(bridge, contentWorld: .page, name: "meMac")
        webView = WKWebView(frame: NSRect(x: 0, y: 0, width: 1180, height: 780), configuration: cfg)
        super.init()
        bridge.handle = { [weak self] body, reply in
            guard let self = self, let dict = body as? [String: Any] else { reply(nil); return }
            self.native.handle(dict, reply: reply)
        }
        webView.navigationDelegate = self
        webView.uiDelegate = self
        webView.setValue(false, forKey: "drawsBackground")   // pas de flash blanc au lancement
        webView.allowsBackForwardNavigationGestures = false
        webView.allowsMagnification = false
        webView.disableAutomaticInsets()   // la page passe sous la barre de titre (fenêtre façon Notion)
        if #available(macOS 13.3, *) { webView.isInspectable = true }
    }

    func load() {
        webView.load(URLRequest(url: URL(string: "me://app/index.html")!))
    }

    /// appelle window.meNative.<méthode>(argument) dans la page
    func native(_ method: String, _ arg: String? = nil) {
        let a = arg.map { WebController.jsString($0) } ?? ""
        webView.evaluateJavaScript("window.meNative&&window.meNative.\(method)(\(a));void 0", completionHandler: nil)
    }

    /// dernière sauvegarde avant de quitter
    func flush(_ done: @escaping () -> Void) {
        webView.callAsyncJavaScript("if (window.meNative) { await window.meNative.flush() } return true",
                                    arguments: [:], in: nil, in: .page) { _ in done() }
    }

    /// synchro reçue d'un iPhone (serveur Wi-Fi local) → fusion par le JS → réponse chiffrée
    func handleLan(_ body: String, reply: @escaping (String) -> Void) {
        webView.callAsyncJavaScript("return window.meLanHandle ? await window.meLanHandle(b) : JSON.stringify({error:'starting'})",
                                    arguments: ["b": body], in: nil, in: .page) { result in
            switch result {
            case .success(let v): reply((v as? String) ?? "{\"error\":\"server\"}")
            case .failure: reply("{\"error\":\"starting\"}")
            }
        }
    }

    static func jsString(_ s: String) -> String {
        guard let d = try? JSONSerialization.data(withJSONObject: [s]), let t = String(data: d, encoding: .utf8) else { return "\"\"" }
        return String(t.dropFirst().dropLast())
    }

    private static let external: Set<String> = ["http", "https", "mailto", "tel", "sms", "facetime"]

    // liens externes → navigateur par défaut ; la fenêtre ne quitte jamais l'app
    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping @MainActor @Sendable (WKNavigationActionPolicy) -> Void) {
        guard let url = navigationAction.request.url, let scheme = url.scheme?.lowercased() else { decisionHandler(.cancel); return }
        if scheme == "me" || scheme == "about" || scheme == "data" || scheme == "blob" { decisionHandler(.allow); return }
        if navigationAction.targetFrame?.isMainFrame == false { decisionHandler(.allow); return }
        if WebController.external.contains(scheme) { NSWorkspace.shared.open(url) }
        decisionHandler(.cancel)
    }

    // window.open(url, '_blank') → navigateur par défaut
    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                 for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = navigationAction.request.url, WebController.external.contains(url.scheme?.lowercased() ?? "") {
            NSWorkspace.shared.open(url)
        }
        return nil
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        webView.reload()   // le moteur web a planté : on recharge (les données sont dans le stockage local)
    }

    // <input type="file"> dans la page (import d'un PDF) → panneau d'ouverture macOS
    func webView(_ webView: WKWebView, runOpenPanelWith parameters: WKOpenPanelParameters,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping ([URL]?) -> Void) {
        let panel = NSOpenPanel()
        panel.canChooseFiles = true
        panel.canChooseDirectories = false
        panel.allowsMultipleSelection = parameters.allowsMultipleSelection
        if #available(macOS 11.0, *), let pdf = UTType(filenameExtension: "pdf") {
            panel.allowedContentTypes = [pdf]
        }
        panel.begin { result in completionHandler(result == .OK ? panel.urls : nil) }
    }
}

/// reçoit les messages JS (avec réponse) : window.webkit.messageHandlers.meMac.postMessage({cmd, ...}) → Promise
final class Bridge: NSObject, WKScriptMessageHandlerWithReply {
    var handle: ((Any, @escaping (Any?) -> Void) -> Void)?

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage,
                               replyHandler: @escaping @MainActor @Sendable (Any?, String?) -> Void) {
        guard let h = handle else { replyHandler(nil, "pas prêt"); return }
        h(message.body) { value in replyHandler(value, nil) }
    }
}

/// sert les fichiers de l'app (Resources/web) à l'adresse me://app/…
final class BundleSchemeHandler: NSObject, WKURLSchemeHandler {
    let root: URL
    init(root: URL) { self.root = root.standardizedFileURL }

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        guard let url = urlSchemeTask.request.url else { urlSchemeTask.didFailWithError(URLError(.badURL)); return }
        var path = url.path
        if path.isEmpty || path == "/" { path = "/index.html" }
        let file = root.appendingPathComponent(String(path.dropFirst())).standardizedFileURL
        guard file.path.hasPrefix(root.path + "/"), let data = try? Data(contentsOf: file) else {
            let r = HTTPURLResponse(url: url, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: ["Content-Type": "text/plain"])!
            urlSchemeTask.didReceive(r)
            urlSchemeTask.didReceive(Data("introuvable".utf8))
            urlSchemeTask.didFinish()
            return
        }
        let types = ["html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "css": "text/css; charset=utf-8",
                     "png": "image/png", "svg": "image/svg+xml", "json": "application/json", "webmanifest": "application/manifest+json"]
        let mime = types[file.pathExtension.lowercased()] ?? "application/octet-stream"
        let r = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1",
                                headerFields: ["Content-Type": mime, "Content-Length": "\(data.count)", "Cache-Control": "no-cache"])!
        urlSchemeTask.didReceive(r)
        urlSchemeTask.didReceive(data)
        urlSchemeTask.didFinish()
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {}
}
