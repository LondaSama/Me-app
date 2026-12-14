import UIKit
import Capacitor
import WebKit
import SwiftUI
import Translation
import WatchConnectivity

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Publie la date d'expiration de la signature (7 jours avec un Apple ID gratuit) pour l'app web.
        MeSigning.publishExpiry()
        return true
    }

    func applicationWillResignActive(_ application: UIApplication) {
        // Sent when the application is about to move from active to inactive state. This can occur for certain types of temporary interruptions (such as an incoming phone call or SMS message) or when the user quits the application and it begins the transition to the background state.
        // Use this method to pause ongoing tasks, disable timers, and invalidate graphics rendering callbacks. Games should use this method to pause the game.
    }

    func applicationDidEnterBackground(_ application: UIApplication) {
        // Use this method to release shared resources, save user data, invalidate timers, and store enough application state information to restore your application to its current state in case it is terminated later.
        // If your application supports background execution, this method is called instead of applicationWillTerminate: when the user quits.
    }

    func applicationWillEnterForeground(_ application: UIApplication) {
        // Called as part of the transition from the background to the active state; here you can undo many of the changes made on entering the background.
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        // Branche la page web sur le lecteur vidéo intégré (une seule fois).
        MeViewer.attach(to: window?.rootViewController as? CAPBridgeViewController)
        // Branche la passerelle Apple Watch (tâches + focus).
        MeWatch.attach(to: window?.rootViewController as? CAPBridgeViewController)
    }

    func applicationWillTerminate(_ application: UIApplication) {
        // Called when the application is about to terminate. Save data if appropriate. See also applicationDidEnterBackground:.
    }

    func application(_ app: UIApplication, open url: URL, options: [UIApplication.OpenURLOptionsKey: Any] = [:]) -> Bool {
        // Called when the app was launched with a url. Feel free to add additional processing here,
        // but if you want the App API to support tracking app url opens, make sure to keep this call
        return ApplicationDelegateProxy.shared.application(app, open: url, options: options)
    }

    func application(_ application: UIApplication, continue userActivity: NSUserActivity, restorationHandler: @escaping ([UIUserActivityRestoring]?) -> Void) -> Bool {
        // Called when the app was launched with an activity, including Universal Links.
        // Feel free to add additional processing here, but if you want the App API to support
        // tracking app url opens, make sure to keep this call
        return ApplicationDelegateProxy.shared.application(application, continue: userActivity, restorationHandler: restorationHandler)
    }

}

/// Signature gratuite (Apple ID) = profil valable 7 jours.
/// On lit sa date d'expiration dans embedded.mobileprovision et on la publie pour l'app web,
/// qui la lit avec @capacitor/preferences (clé "me_expiry") pour afficher le compte à rebours
/// et programmer un rappel la veille.
enum MeSigning {
    static let storageKey = "CapacitorStorage.me_expiry"

    static func publishExpiry() {
        let defaults = UserDefaults.standard
        guard let date = expirationDate() else {
            defaults.removeObject(forKey: storageKey)
            return
        }
        defaults.set(ISO8601DateFormatter().string(from: date), forKey: storageKey)
    }

    static func expirationDate() -> Date? {
        guard let url = Bundle.main.url(forResource: "embedded", withExtension: "mobileprovision"),
              let data = try? Data(contentsOf: url) else { return nil }
        // Le profil est une enveloppe PKCS#7 qui contient un plist XML lisible tel quel.
        guard let start = data.range(of: Data("<?xml".utf8)),
              let end = data.range(of: Data("</plist>".utf8), in: start.lowerBound..<data.endIndex) else { return nil }
        let plistData = data.subdata(in: start.lowerBound..<end.upperBound)
        guard let plist = try? PropertyListSerialization.propertyList(from: plistData, options: [], format: nil) as? [String: Any] else { return nil }
        return plist["ExpirationDate"] as? Date
    }
}

/// Vidéos et pages (traduction) affichées dans l'app : window.webkit.messageHandlers.meWeb côté JS.
final class MeViewer: NSObject, WKScriptMessageHandler {
    static let shared = MeViewer()
    private var attached = false
    private weak var host: UIViewController?
    private weak var web: WKWebView?
    private var player: WKWebView?
    private var playerURL = ""

    static func attach(to vc: CAPBridgeViewController?) {
        guard !shared.attached, let vc = vc, let web = vc.webView else { return }
        web.configuration.userContentController.add(shared, name: "meWeb")
        shared.host = vc
        shared.web = web
        web.configuration.userContentController.addScriptMessageHandler(MeTranslator.shared, contentWorld: .page, name: "meTr")
        MeTranslator.shared.host = vc
        shared.attached = true
    }

    func userContentController(_ c: WKUserContentController, didReceive message: WKScriptMessage) {
        if let b = message.body as? [String: Any], let cmd = b["cmd"] as? String {
            if cmd == "vplay" { vplay(b) } else if cmd == "vstop" { vstop() }
            return
        }
        guard let b = message.body as? [String: Any], let s = b["url"] as? String, let url = URL(string: s),
              ["http", "https"].contains(url.scheme?.lowercased() ?? "") else { return }
        let page = MeViewerPage(url: url, embed: b["embed"] as? Bool ?? false)
        let nav = UINavigationController(rootViewController: page)
        nav.modalPresentationStyle = .pageSheet
        host?.present(nav, animated: true)
    }
}

extension MeViewer {
    /// lecteur vidéo posé dans la page, à l'emplacement donné par le JS (suit le défilement)
    func vplay(_ b: [String: Any]) {
        guard let web = web, let s = b["url"] as? String, let url = URL(string: s),
              ["http", "https"].contains(url.scheme?.lowercased() ?? "") else { return }
        func n(_ k: String) -> CGFloat { CGFloat((b[k] as? NSNumber)?.doubleValue ?? 0) }
        if player == nil || playerURL != s {
            player?.removeFromSuperview()
            let cfg = WKWebViewConfiguration()
            cfg.allowsInlineMediaPlayback = true
            cfg.mediaTypesRequiringUserActionForPlayback = []
            let w = WKWebView(frame: .zero, configuration: cfg)
            w.isOpaque = false
            w.backgroundColor = .black
            w.scrollView.isScrollEnabled = false
            let src = s.replacingOccurrences(of: "\"", with: "%22")
            w.loadHTMLString("<!doctype html><meta name=viewport content='width=device-width,initial-scale=1'><body style='margin:0;background:#000;height:100vh'><iframe src=\"\(src)\" style='border:0;width:100%;height:100%' allow='autoplay; fullscreen; encrypted-media; picture-in-picture' referrerpolicy='strict-origin-when-cross-origin' allowfullscreen></iframe>",
                             baseURL: URL(string: "https://com.theo.me/"))
            web.addSubview(w)
            player = w
            playerURL = s
        }
        player?.frame = CGRect(x: n("x"), y: n("y"), width: n("w"), height: n("h"))
        player?.isHidden = !((b["show"] as? NSNumber)?.boolValue ?? true)
    }

    func vstop() {
        player?.loadHTMLString("", baseURL: nil)
        player?.removeFromSuperview()
        player = nil
        playerURL = ""
    }
}

/// Traduction en français dans l'app, par le moteur d'Apple (sur l'appareil, iOS 18 ou plus).
@available(iOS 18.0, *)
final class TranslatorModel: ObservableObject {
    @Published var config: TranslationSession.Configuration?
    var texts: [String] = []
    var finish: (([String]?, String?) -> Void)?
}

@available(iOS 18.0, *)
struct TranslatorHost: View {
    @ObservedObject var model: TranslatorModel
    var body: some View {
        Color.clear.frame(width: 2, height: 2)
            .translationTask(model.config) { session in
                let texts = model.texts
                do {
                    let reqs = texts.enumerated().map { TranslationSession.Request(sourceText: $0.element, clientIdentifier: String($0.offset)) }
                    let res = try await session.translations(from: reqs)
                    var out = texts
                    for r in res { if let c = r.clientIdentifier, let i = Int(c), i < out.count { out[i] = r.targetText } }
                    model.finish?(out, nil)
                } catch {
                    model.finish?(nil, error.localizedDescription)
                }
            }
    }
}

final class MeTranslator: NSObject, WKScriptMessageHandlerWithReply {
    static let shared = MeTranslator()
    weak var host: UIViewController?
    private var box: Any?
    private var hosting: Any?

    func userContentController(_ c: WKUserContentController, didReceive message: WKScriptMessage,
                               replyHandler: @escaping (Any?, String?) -> Void) {
        let texts = (message.body as? [String: Any])?["texts"] as? [String] ?? []
        guard #available(iOS 18.0, *) else { replyHandler(["error": "La traduction demande iOS 18 ou plus"], nil); return }
        guard let host = host else { replyHandler(["error": "Traduction indisponible"], nil); return }
        let model: TranslatorModel
        if let m = box as? TranslatorModel { model = m } else {
            model = TranslatorModel()
            box = model
            let hc = UIHostingController(rootView: TranslatorHost(model: model))
            hc.view.backgroundColor = .clear
            hc.view.isUserInteractionEnabled = false
            hc.view.frame = CGRect(x: 0, y: 0, width: 2, height: 2)
            host.addChild(hc)
            host.view.addSubview(hc.view)
            hc.didMove(toParent: host)
            hosting = hc
        }
        model.texts = texts
        model.finish = { out, err in
            DispatchQueue.main.async {
                model.finish = nil
                if let out = out { replyHandler(["texts": out], nil) } else { replyHandler(["error": err ?? "Traduction impossible"], nil) }
            }
        }
        if model.config == nil {
            model.config = TranslationSession.Configuration(source: nil, target: Locale.Language(identifier: "fr"))
        } else {
            model.config?.invalidate()
        }
    }
}

/// Passerelle Apple Watch : la page web envoie {cmd:"sync", payload:{tasks, focus, at}}
/// via window.webkit.messageHandlers.meWatch ; on relaie à la montre par WatchConnectivity.
/// La montre renvoie {action:"toggle", id} ; on appelle window.meWatchApply(...) côté web.
final class MeWatch: NSObject, WKScriptMessageHandler, WCSessionDelegate {
    static let shared = MeWatch()
    private var attached = false
    private weak var web: WKWebView?
    private var last: [String: Any] = [:]

    static func attach(to vc: CAPBridgeViewController?) {
        guard !shared.attached, let vc = vc, let web = vc.webView else { return }
        web.configuration.userContentController.add(shared, name: "meWatch")
        shared.web = web
        shared.attached = true
        if WCSession.isSupported() {
            WCSession.default.delegate = shared
            WCSession.default.activate()
        }
    }

    func userContentController(_ c: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let b = message.body as? [String: Any], (b["cmd"] as? String) == "sync",
              let payload = b["payload"] as? [String: Any] else { return }
        last = payload
        guard WCSession.isSupported() else { return }
        let s = WCSession.default
        guard s.activationState == .activated else { return }
        try? s.updateApplicationContext(payload)
    }

    private func relayToWeb(_ msg: [String: Any]) {
        guard let action = msg["action"] as? String else { return }
        guard let data = try? JSONSerialization.data(withJSONObject: msg), let json = String(data: data, encoding: .utf8) else { return }
        _ = action
        DispatchQueue.main.async {
            self.web?.evaluateJavaScript("window.meWatchApply && window.meWatchApply(\(json))", completionHandler: nil)
        }
    }

    // WCSessionDelegate
    func session(_ session: WCSession, activationDidCompleteWith activationState: WCSessionActivationState, error: Error?) {
        if activationState == .activated, !last.isEmpty { try? session.updateApplicationContext(last) }
    }
    func sessionDidBecomeInactive(_ session: WCSession) {}
    func sessionDidDeactivate(_ session: WCSession) { session.activate() }
    func session(_ session: WCSession, didReceiveMessage message: [String: Any]) { relayToWeb(message) }
    func session(_ session: WCSession, didReceiveUserInfo userInfo: [String: Any]) { relayToWeb(userInfo) }
}

final class MeViewerPage: UIViewController {
    private let url: URL
    private let embed: Bool

    init(url: URL, embed: Bool) {
        self.url = url
        self.embed = embed
        super.init(nibName: nil, bundle: nil)
    }
    required init?(coder: NSCoder) { fatalError("non utilisé") }

    override func viewDidLoad() {
        super.viewDidLoad()
        let cfg = WKWebViewConfiguration()
        cfg.allowsInlineMediaPlayback = true
        cfg.mediaTypesRequiringUserActionForPlayback = []
        let web = WKWebView(frame: view.bounds, configuration: cfg)
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        view.backgroundColor = embed ? .black : .systemBackground
        view.addSubview(web)
        navigationItem.rightBarButtonItem = UIBarButtonItem(barButtonSystemItem: .close, target: self, action: #selector(close))
        if embed {
            web.isOpaque = false
            web.backgroundColor = .black
            let src = url.absoluteString.replacingOccurrences(of: "\"", with: "%22")
            let html = "<!doctype html><meta name=viewport content='width=device-width,initial-scale=1'><body style='margin:0;background:#000;display:flex;align-items:center;height:100vh'>"
                + "<iframe src=\"\(src)\" style='border:0;width:100%;aspect-ratio:16/9' allow='autoplay; fullscreen; encrypted-media; picture-in-picture' referrerpolicy='strict-origin-when-cross-origin' allowfullscreen></iframe>"
            web.loadHTMLString(html, baseURL: URL(string: "https://com.theo.me/"))
        } else {
            web.load(URLRequest(url: url))
        }
    }

    @objc private func close() { dismiss(animated: true) }
}
