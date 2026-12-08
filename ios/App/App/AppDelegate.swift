import UIKit
import Capacitor
import WebKit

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

    static func attach(to vc: CAPBridgeViewController?) {
        guard !shared.attached, let vc = vc, let web = vc.webView else { return }
        web.configuration.userContentController.add(shared, name: "meWeb")
        shared.host = vc
        shared.attached = true
    }

    func userContentController(_ c: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let b = message.body as? [String: Any], let s = b["url"] as? String, let url = URL(string: s),
              ["http", "https"].contains(url.scheme?.lowercased() ?? "") else { return }
        let page = MeViewerPage(url: url, embed: b["embed"] as? Bool ?? false)
        let nav = UINavigationController(rootViewController: page)
        nav.modalPresentationStyle = .pageSheet
        host?.present(nav, animated: true)
    }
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
