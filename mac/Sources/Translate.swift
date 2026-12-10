// Traduction en français dans l'app, par le moteur d'Apple (sur l'appareil, sans clé ni compte).
import AppKit
import SwiftUI
import Translation
import WebKit

@available(macOS 15.0, *)
final class TranslatorModel: ObservableObject {
    @Published var config: TranslationSession.Configuration?
    var texts: [String] = []
    var finish: (([String]?, String?) -> Void)?
}

@available(macOS 15.0, *)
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

final class MeTranslator {
    static let shared = MeTranslator()
    private var box: Any?

    func translate(_ texts: [String], host: NSView, reply: @escaping (Any?) -> Void) {
        guard #available(macOS 15.0, *) else { reply(["error": "La traduction demande macOS 15 ou plus"]); return }
        let model: TranslatorModel
        if let m = box as? TranslatorModel { model = m } else {
            model = TranslatorModel()
            box = model
            let hv = NSHostingView(rootView: TranslatorHost(model: model))
            hv.frame = NSRect(x: 0, y: 0, width: 2, height: 2)
            host.addSubview(hv)
        }
        model.texts = texts
        model.finish = { out, err in
            DispatchQueue.main.async {
                model.finish = nil
                if let out = out { reply(["texts": out]) } else { reply(["error": err ?? "Traduction impossible"]) }
            }
        }
        if model.config == nil {
            model.config = TranslationSession.Configuration(source: nil, target: Locale.Language(identifier: "fr"))
        } else {
            model.config?.invalidate()
        }
    }
}

/// Lecteur vidéo posé dans la page, à l'emplacement que le JS indique (suit le défilement).
enum InlinePlayer { static var view: WKWebView?; static var url = "" }

extension AppDelegate {
    func vplay(_ b: [String: Any]) {
        guard let host = web?.webView, let s = b["url"] as? String, let url = URL(string: s),
              ["http", "https"].contains(url.scheme?.lowercased() ?? "") else { return }
        func n(_ k: String) -> CGFloat { CGFloat((b[k] as? NSNumber)?.doubleValue ?? 0) }
        if InlinePlayer.view == nil || InlinePlayer.url != s {
            InlinePlayer.view?.removeFromSuperview()
            let cfg = WKWebViewConfiguration()
            cfg.mediaTypesRequiringUserActionForPlayback = []
            cfg.preferences.isElementFullscreenEnabled = true
            let w = WKWebView(frame: .zero, configuration: cfg)
            w.setValue(false, forKey: "drawsBackground")
            let src = url.absoluteString.replacingOccurrences(of: "\"", with: "%22")
            w.loadHTMLString("<!doctype html><body style='margin:0;background:#000;height:100vh'><iframe src=\"\(src)\" style='border:0;width:100%;height:100%' allow='autoplay; fullscreen; encrypted-media; picture-in-picture' referrerpolicy='strict-origin-when-cross-origin' allowfullscreen></iframe>",
                             baseURL: URL(string: "https://com.theo.me/"))
            host.addSubview(w)
            InlinePlayer.view = w
            InlinePlayer.url = s
        }
        InlinePlayer.view?.frame = NSRect(x: n("x"), y: n("y"), width: n("w"), height: n("h"))
        InlinePlayer.view?.isHidden = !((b["show"] as? NSNumber)?.boolValue ?? true)
    }

    func vstop() {
        if let w = InlinePlayer.view { w.loadHTMLString("", baseURL: nil); w.removeFromSuperview() }
        InlinePlayer.view = nil
        InlinePlayer.url = ""
    }
}
