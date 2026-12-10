// Me pour Mac : la même app que sur l'iPhone (même code HTML/JS), dans une vraie fenêtre macOS.
// Swift + WebKit, compilée sans Xcode par mac/build.sh.
import AppKit
import UserNotifications

@main
final class AppDelegate: NSObject, NSApplicationDelegate, NSWindowDelegate, UNUserNotificationCenterDelegate {
    static func main() {
        let app = NSApplication.shared
        let delegate = AppDelegate()
        app.delegate = delegate
        app.setActivationPolicy(.regular)
        withExtendedLifetime(delegate) { app.run() }
    }

    var window: NSWindow!
    var web: WebController!
    var status: StatusBar!
    let pip = FocusPip()
    let server = LanServer()
    private var tickTimer: Timer?
    private var sigterm: DispatchSourceSignal?
    private var activity: NSObjectProtocol?
    private var quitting = false

    func applicationDidFinishLaunching(_ notification: Notification) {
        Journal.write("lancement de Me \(Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? "?") · macOS \(ProcessInfo.processInfo.operatingSystemVersionString)")
        // Me sert de relais à l'iPhone : macOS ne doit pas l'endormir (« App Nap ») quand la fenêtre est cachée,
        // sinon la synchro Wi-Fi attend jusqu'à une minute. La veille normale du Mac reste permise.
        activity = ProcessInfo.processInfo.beginActivity(options: [.userInitiatedAllowingIdleSystemSleep],
                                                         reason: "Synchro Wi-Fi avec l'iPhone")
        UNUserNotificationCenter.current().delegate = self
        web = WebController(app: self)
        buildWindow()
        buildMenus()
        status = StatusBar(app: self)
        // l'iPhone se synchronise en parlant directement à ce serveur (Wi-Fi local)
        server.onRequest = { [weak self] body, reply in
            guard let self = self else { reply("{\"error\":\"starting\"}"); return }
            self.web.handleLan(body, reply: reply)
        }
        server.start()
        web.load()
        // synchro cloud + changement de jour, même fenêtre fermée
        tickTimer = Timer.scheduledTimer(timeInterval: 60, target: self, selector: #selector(tick), userInfo: nil, repeats: true)
        NSWorkspace.shared.notificationCenter.addObserver(self, selector: #selector(didWake), name: NSWorkspace.didWakeNotification, object: nil)
        // « pkill » ou extinction : on quitte proprement (les données sont écrites avant)
        signal(SIGTERM, SIG_IGN)
        let src = DispatchSource.makeSignalSource(signal: SIGTERM, queue: .main)
        src.setEventHandler { NSApp.terminate(nil) }
        src.resume()
        sigterm = src
        activate()
    }

    // MARK: fenêtre
    var chrome: ChromeView!
    private var lastBar: [String: Any] = [:]

    func buildWindow() {
        window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 1180, height: 780),
                          styleMask: [.titled, .closable, .miniaturizable, .resizable, .fullSizeContentView],
                          backing: .buffered, defer: false)
        window.title = "Me"
        // façon Notion : la page couvre toute la fenêtre ; une barre d'outils vide « unifiée » place
        // les boutons de fenêtre à la hauteur de la barre du haut de la page, sans trait de séparation
        window.titlebarAppearsTransparent = true
        window.titleVisibility = .hidden
        let bar = NSToolbar(identifier: "MeToolbar")
        bar.allowsUserCustomization = false
        window.toolbar = bar
        window.toolbarStyle = .unified
        window.titlebarSeparatorStyle = .none
        window.isReleasedWhenClosed = false
        window.tabbingMode = .disallowed
        window.minSize = NSSize(width: 720, height: 540)
        restoreChrome()
        chrome = ChromeView(web: web.webView)
        window.contentView = chrome
        window.delegate = self
        window.center()
        window.setFrameAutosaveName("MeMainWindow")
        window.makeKeyAndOrderFront(nil)
        layoutChrome()
    }

    /// Fond et apparence de la fenêtre = thème affiché (app ou lecteur) ; « Système » suit macOS.
    /// Gardés pour le prochain lancement : pas d'éclair de la mauvaise couleur à l'ouverture.
    func setChrome(bg: String, light: Bool, auto: Bool) {
        applyChrome(bg: bg, light: light, auto: auto)
        UserDefaults.standard.set(["bg": bg, "light": light, "auto": auto], forKey: "MeChrome")
    }

    private func applyChrome(bg: String, light: Bool, auto: Bool) {
        window.backgroundColor = auto ? AppDelegate.systemBackground : NSColor(hex: bg)
        window.appearance = auto ? nil : NSAppearance(named: light ? .aqua : .darkAqua)
    }

    private func restoreChrome() {
        let s = UserDefaults.standard.dictionary(forKey: "MeChrome") ?? [:]
        applyChrome(bg: s["bg"] as? String ?? "#F2F0EB", light: s["light"] as? Bool ?? true, auto: s["auto"] as? Bool ?? true)
    }

    /// fond blanc ou gris très sombre selon l'apparence de macOS (thème « Système »)
    static let systemBackground = NSColor(name: nil) { a in
        a.bestMatch(from: [.aqua, .darkAqua]) == .darkAqua ? NSColor(hex: "#121211") : NSColor(hex: "#F2F0EB")
    }

    /// Hauteur de la barre du haut de la page, centrée sur les boutons de fenêtre (2 × leur milieu),
    /// et bord droit des boutons, en points. (macOS 26 réserve plus haut que les boutons : on s'aligne sur eux.)
    func chromeMetrics() -> [String: Any] {
        guard let w = window else { return [:] }
        let fs = w.styleMask.contains(.fullScreen)
        var tb: CGFloat = 0, tlx: CGFloat = 0
        if !fs, let c = w.standardWindowButton(.closeButton), let sv = c.superview {
            tb = (2 * (w.frame.height - sv.convert(c.frame, to: nil).midY)).rounded()
        }
        if !fs, tb <= 0 || tb > 120 { tb = max(0, (w.frame.height - w.contentLayoutRect.height).rounded()) }
        if let z = w.standardWindowButton(.zoomButton), let sv = z.superview {
            tlx = sv.convert(z.frame, to: nil).maxX.rounded()
        }
        return ["tb": Int(tb), "tlx": Int(tlx), "fs": fs]
    }

    /// La bande du haut déplace la fenêtre ; la page reçoit les mesures (window.meNative.chrome)
    func layoutChrome(notify: Bool = false) {
        let m = chromeMetrics()
        if m["fs"] as? Bool == false { lastBar = m }
        chrome.setStrip(height: CGFloat(m["tb"] as? Int ?? 0))
        if notify { sendChrome(m) }
    }

    private func sendChrome(_ m: [String: Any]) {
        if let d = try? JSONSerialization.data(withJSONObject: m), let s = String(data: d, encoding: .utf8) { web.native("chrome", s) }
    }

    // plein écran : la barre d'outils se cache avec la barre des menus, la page remonte tout en haut
    func window(_ window: NSWindow, willUseFullScreenPresentationOptions proposedOptions: NSApplication.PresentationOptions = []) -> NSApplication.PresentationOptions {
        proposedOptions.union(.autoHideToolbar)
    }
    func windowWillEnterFullScreen(_ notification: Notification) {
        chrome.setStrip(height: 0)
        sendChrome(["tb": 0, "tlx": 0, "fs": true])
    }
    func windowDidEnterFullScreen(_ notification: Notification) { layoutChrome(notify: true) }
    func windowWillExitFullScreen(_ notification: Notification) {
        if !lastBar.isEmpty { sendChrome(lastBar) }
    }
    func windowDidExitFullScreen(_ notification: Notification) { layoutChrome(notify: true) }

    @objc func showWindow() {
        if window.isMiniaturized { window.deminiaturize(nil) }
        window.makeKeyAndOrderFront(nil)
        activate()
    }

    private func activate() {
        if #available(macOS 14.0, *) { NSApp.activate() } else { NSApp.activate(ignoringOtherApps: true) }
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { false }

    func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows flag: Bool) -> Bool {
        if !flag { showWindow() }
        return true
    }

    func applicationDidBecomeActive(_ notification: Notification) { web?.native("resume") }

    func applicationShouldTerminate(_ sender: NSApplication) -> NSApplication.TerminateReply {
        if quitting { return .terminateNow }
        quitting = true
        var replied = false
        let finish = {
            if replied { return }
            replied = true
            NSApp.reply(toApplicationShouldTerminate: true)
        }
        web.flush { finish() }   // dernière sauvegarde sur le disque
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.5) { finish() }
        return .terminateLater
    }

    @objc private func tick() { web.native("tick") }
    @objc private func didWake() { web.native("resume") }

    // MARK: notifications (affichées même quand Me est au premier plan)
    func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification,
                                withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
        completionHandler([.banner, .sound, .list])
    }

    func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse,
                                withCompletionHandler completionHandler: @escaping () -> Void) {
        DispatchQueue.main.async { self.showWindow() }
        completionHandler()
    }

    // MARK: menus
    private func item(_ title: String, _ action: Selector?, _ key: String = "", _ mods: NSEvent.ModifierFlags = .command, target: AnyObject? = nil) -> NSMenuItem {
        let it = NSMenuItem(title: title, action: action, keyEquivalent: key)
        it.keyEquivalentModifierMask = mods
        it.target = target
        return it
    }

    private func submenu(_ title: String, _ items: [NSMenuItem]) -> NSMenuItem {
        let top = NSMenuItem(title: title, action: nil, keyEquivalent: "")
        let m = NSMenu(title: title)
        items.forEach { m.addItem($0) }
        top.submenu = m
        return top
    }

    func buildMenus() {
        let main = NSMenu()
        main.addItem(submenu("Me", [
            item("À propos de Me", #selector(NSApplication.orderFrontStandardAboutPanel(_:)), ""),
            .separator(),
            item("Synchroniser maintenant", #selector(syncNow), "r", target: self),
            .separator(),
            item("Masquer Me", #selector(NSApplication.hide(_:)), "h"),
            item("Masquer les autres", #selector(NSApplication.hideOtherApplications(_:)), "h", [.command, .option]),
            item("Tout afficher", #selector(NSApplication.unhideAllApplications(_:)), ""),
            .separator(),
            item("Quitter Me", #selector(NSApplication.terminate(_:)), "q"),
        ]))
        main.addItem(submenu("Fichier", [
            act("Rechercher…", "search", "k"),
            .separator(),
            act("Nouveau…", "addmenu", "n"),
            act("Nouveau bloc", "addtask", "t"),
            act("Nouveau tournage", "shootadd", "t", [.command, .shift]),
            act("Nouvelle idée", "idea-add", "n", [.command, .option]),
            act("Nouveau client", "addclient", "n", [.command, .shift]),
            act("Démarrer un focus", "startfocus", "f", [.command, .shift]),
            .separator(),
            item("Fermer la fenêtre", #selector(NSWindow.performClose(_:)), "w"),
        ]))
        main.addItem(submenu("Édition", [
            item("Annuler", Selector(("undo:")), "z"),
            item("Rétablir", Selector(("redo:")), "z", [.command, .shift]),
            .separator(),
            item("Couper", #selector(NSText.cut(_:)), "x"),
            item("Copier", #selector(NSText.copy(_:)), "c"),
            item("Coller", #selector(NSText.paste(_:)), "v"),
            item("Tout sélectionner", #selector(NSText.selectAll(_:)), "a"),
        ]))
        let tabs: [(String, String)] = [("Accueil", "home"), ("Planning", "jour"), ("Focus", "focus"), ("Tournages", "shoots"),
                                        ("Idées", "idees"), ("News", "news"), ("Clients", "clients"), ("Lecture", "biblio"),
                                        ("Moi", "moi"), ("Synchro", "sync")]
        main.addItem(submenu("Aller", tabs.enumerated().map { i, t in
            let it = item(t.0, #selector(goTab(_:)), i < 9 ? "\(i + 1)" : "", target: self)
            it.representedObject = t.1
            return it
        }))
        let win = submenu("Fenêtre", [
            item("Réduire", #selector(NSWindow.performMiniaturize(_:)), "m"),
            item("Zoom", #selector(NSWindow.performZoom(_:)), ""),
            .separator(),
            item("Me", #selector(showWindow), "0", target: self),
            item("Tout ramener au premier plan", #selector(NSApplication.arrangeInFront(_:)), ""),
        ])
        main.addItem(win)
        NSApp.mainMenu = main
        NSApp.windowsMenu = win.submenu
    }

    private func act(_ title: String, _ action: String, _ key: String, _ mods: NSEvent.ModifierFlags = .command) -> NSMenuItem {
        let it = item(title, #selector(doAct(_:)), key, mods, target: self)
        it.representedObject = action
        return it
    }

    @objc func goTab(_ sender: NSMenuItem) {
        showWindow()
        if let s = sender.representedObject as? String { web.native("go", s) }
    }

    @objc func doAct(_ sender: NSMenuItem) {
        showWindow()
        if let a = sender.representedObject as? String { web.native("act", a) }
    }

    @objc func syncNow() { web.native("sync") }
}

extension NSColor {
    /// "#RRGGBB" → couleur (gris sombre par défaut)
    convenience init(hex: String) {
        var s = hex.trimmingCharacters(in: .whitespaces)
        if s.hasPrefix("#") { s.removeFirst() }
        var v: UInt64 = 0x0A0A0B
        if s.count == 6, let x = UInt64(s, radix: 16) { v = x }
        self.init(srgbRed: CGFloat((v >> 16) & 0xFF) / 255, green: CGFloat((v >> 8) & 0xFF) / 255, blue: CGFloat(v & 0xFF) / 255, alpha: 1)
    }
}
