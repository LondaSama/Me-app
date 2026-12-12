// Ce que le JS de Me peut demander à macOS : mac('commande', {…}) côté JS.
import AppKit
import WebKit
import CoreImage
import ServiceManagement
import SystemConfiguration
import UserNotifications

final class Native {
    private weak var app: AppDelegate?
    init(app: AppDelegate) { self.app = app }

    func handle(_ b: [String: Any], reply: @escaping (Any?) -> Void) {
        switch b["cmd"] as? String ?? "" {
        case "info":
            var i = Native.info()
            if let m = app?.chromeMetrics() { i.merge(m) { _, n in n } }
            reply(i)
        case "server": reply(["state": app?.server.state ?? "starting", "port": Int(LanServer.port)])
        case "qr": reply(Native.qr(b["text"] as? String ?? ""))
        case "notifPerm": Native.notifPerm(ask: b["ask"] as? Bool ?? false, reply: reply)
        case "notify": Native.notify(b["list"] as? [[String: Any]] ?? []); reply(true)
        case "notifCancel":
            let ids = (b["ids"] as? [Any] ?? []).map { "me-\($0)" }
            UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: ids)
            reply(true)
        case "focus": app?.status.setFocus(b); app?.pip.setFocus(b); reply(true)
        case "syncLine": app?.status.setSync(b["text"] as? String ?? ""); reply(true)
        case "theme":
            app?.setChrome(bg: b["bg"] as? String ?? "#F2F0EB", light: b["light"] as? Bool ?? true, auto: b["auto"] as? Bool ?? false)
            reply(true)
        case "open":
            if let s = b["url"] as? String, let u = URL(string: s), ["http", "https", "mailto"].contains(u.scheme?.lowercased() ?? "") {
                NSWorkspace.shared.open(u)
            }
            reply(true)
        case "web": app?.openViewer(b); reply(true)
        case "vplay": app?.vplay(b); reply(true)
        case "vstop": app?.vstop(); reply(true)
        case "translate":
            let host: NSView = app?.web?.webView.superview ?? NSView()
            MeTranslator.shared.translate(b["texts"] as? [String] ?? [], host: host, reply: reply)
        case "openApp": reply(Native.openApp(b["name"] as? String ?? ""))
        case "copy":
            NSPasteboard.general.clearContents()
            NSPasteboard.general.setString(b["text"] as? String ?? "", forType: .string)
            reply(true)
        case "http": Native.http(b, reply: reply)
        case "persist": reply(Store.persist(b))
        case "pdfStore": reply(Store.pdfStore(b["id"] as? String ?? "", b["b64"] as? String ?? ""))
        case "restore": reply(Store.restore())
        case "recover": reply(Store.recover())
        case "loginItem": reply(Native.loginItem(b["on"] as? Bool))
        case "log": Journal.write(String((b["msg"] as? String ?? "").prefix(300))); reply(true)
        default: reply(nil)
        }
    }

    // MARK: nom du Mac, adresse sur le réseau local
    static func info() -> [String: Any] {
        let name = (SCDynamicStoreCopyComputerName(nil, nil) as String?) ?? Host.current().localizedName ?? "Mac"
        let local = (SCDynamicStoreCopyLocalHostName(nil) as String?) ?? ""
        let version = Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? "1.0"
        return ["name": name, "host": local.isEmpty ? "" : local + ".local", "ips": ipv4(), "port": Int(LanServer.port), "version": version]
    }

    static func ipv4() -> [String] {
        var out: [String] = []
        var ifap: UnsafeMutablePointer<ifaddrs>?
        guard getifaddrs(&ifap) == 0 else { return out }
        defer { freeifaddrs(ifap) }
        var p = ifap
        while let i = p {
            defer { p = i.pointee.ifa_next }
            let flags = Int32(i.pointee.ifa_flags)
            guard let a = i.pointee.ifa_addr, a.pointee.sa_family == UInt8(AF_INET),
                  flags & IFF_UP != 0, flags & IFF_RUNNING != 0, flags & IFF_LOOPBACK == 0 else { continue }
            let ifname = String(cString: i.pointee.ifa_name)
            if ["utun", "awdl", "llw", "bridge", "gif", "stf", "anpi", "ap"].contains(where: { ifname.hasPrefix($0) }) { continue }
            var host = [CChar](repeating: 0, count: Int(NI_MAXHOST))
            if getnameinfo(a, socklen_t(a.pointee.sa_len), &host, socklen_t(host.count), nil, 0, NI_NUMERICHOST) == 0 {
                let s = host.withUnsafeBufferPointer { String(cString: $0.baseAddress!) }
                if !s.hasPrefix("169.254.") && !out.contains(s) { out.append(s) }
            }
        }
        return out
    }

    // MARK: QR code de jumelage (PNG en data URL)
    static func qr(_ text: String) -> String {
        guard let f = CIFilter(name: "CIQRCodeGenerator") else { return "" }
        f.setValue(Data(text.utf8), forKey: "inputMessage")
        f.setValue("M", forKey: "inputCorrectionLevel")
        guard let out = f.outputImage else { return "" }
        let img = out.samplingNearest().transformed(by: CGAffineTransform(scaleX: 12, y: 12))
        let ctx = CIContext(options: [.useSoftwareRenderer: false])
        guard let cg = ctx.createCGImage(img, from: img.extent) else { return "" }
        let rep = NSBitmapImageRep(cgImage: cg)
        guard let png = rep.representation(using: .png, properties: [:]) else { return "" }
        return "data:image/png;base64," + png.base64EncodedString()
    }

    // MARK: notifications
    static func notifPerm(ask: Bool, reply: @escaping (Any?) -> Void) {
        let c = UNUserNotificationCenter.current()
        c.getNotificationSettings { s in
            let st = s.authorizationStatus
            if st == .authorized || st == .provisional { DispatchQueue.main.async { reply(["granted": true]) }; return }
            if !ask || st == .denied { DispatchQueue.main.async { reply(["granted": false]) }; return }
            c.requestAuthorization(options: [.alert, .sound, .badge]) { ok, _ in
                DispatchQueue.main.async { reply(["granted": ok]) }
            }
        }
    }

    static func notify(_ list: [[String: Any]]) {
        let c = UNUserNotificationCenter.current()
        for n in list {
            let content = UNMutableNotificationContent()
            content.title = n["title"] as? String ?? "Me"
            content.body = n["body"] as? String ?? ""
            content.sound = .default
            let trigger: UNNotificationTrigger
            let hour = (n["hour"] as? NSNumber)?.intValue ?? -1
            if hour >= 0 {
                var dc = DateComponents()
                dc.hour = hour
                dc.minute = (n["minute"] as? NSNumber)?.intValue ?? 0
                trigger = UNCalendarNotificationTrigger(dateMatching: dc, repeats: true)
            } else if let at = (n["at"] as? NSNumber)?.doubleValue, at > 0 {
                let date = Date(timeIntervalSince1970: at / 1000)
                if date.timeIntervalSinceNow < 1 { continue }
                let dc = Calendar.current.dateComponents([.year, .month, .day, .hour, .minute, .second], from: date)
                trigger = UNCalendarNotificationTrigger(dateMatching: dc, repeats: false)
            } else { continue }
            let id = "me-\((n["id"] as? NSNumber)?.intValue ?? 0)"
            c.add(UNNotificationRequest(identifier: id, content: content, trigger: trigger))
        }
    }

    // MARK: ouvrir une app (ex. Sideloadly pour renouveler l'app iPhone)
    static func openApp(_ name: String) -> Bool {
        guard !name.isEmpty, !name.contains("/") else { return false }
        let dirs = ["/Applications", NSHomeDirectory() + "/Applications", "/Applications/Utilities"]
        for d in dirs {
            let u = URL(fileURLWithPath: d).appendingPathComponent(name + ".app")
            if FileManager.default.fileExists(atPath: u.path) {
                NSWorkspace.shared.openApplication(at: u, configuration: NSWorkspace.OpenConfiguration(), completionHandler: nil)
                return true
            }
        }
        return false
    }

    // MARK: requêtes réseau (articles à lire, cloud Supabase) — sans les limites CORS du navigateur
    static func http(_ b: [String: Any], reply: @escaping (Any?) -> Void) {
        guard let s = b["url"] as? String, let url = URL(string: s), ["http", "https"].contains(url.scheme?.lowercased() ?? "") else {
            reply(["error": "adresse invalide"]); return
        }
        var req = URLRequest(url: url)
        req.cachePolicy = .reloadIgnoringLocalCacheData
        req.timeoutInterval = max(3, ((b["timeout"] as? NSNumber)?.doubleValue ?? 15000) / 1000)
        req.httpMethod = (b["method"] as? String ?? "GET").uppercased()
        for (k, v) in b["headers"] as? [String: Any] ?? [:] { req.setValue("\(v)", forHTTPHeaderField: k) }
        if let body = b["body"] as? String { req.httpBody = Data(body.utf8) }
        URLSession.shared.dataTask(with: req) { data, resp, err in
            var out: [String: Any]
            if let err = err {
                out = ["error": err.localizedDescription]
            } else {
                let h = resp as? HTTPURLResponse
                let d = data ?? Data()
                var text: String?
                if let name = h?.textEncodingName {
                    let cf = CFStringConvertIANACharSetNameToEncoding(name as CFString)
                    if cf != kCFStringEncodingInvalidId {
                        text = String(data: d, encoding: String.Encoding(rawValue: CFStringConvertEncodingToNSStringEncoding(cf)))
                    }
                }
                if text == nil { text = String(data: d, encoding: .utf8) ?? String(data: d, encoding: .isoLatin1) }
                out = ["status": h?.statusCode ?? 0, "body": text ?? ""]
            }
            DispatchQueue.main.async { reply(out) }
        }.resume()
    }

    // MARK: ouvrir Me à la connexion
    static func loginItem(_ on: Bool?) -> [String: Any] {
        let svc = SMAppService.mainApp
        var msg = ""
        if let on = on {
            do {
                if on { try svc.register() } else { try svc.unregister() }
            } catch {
                if svc.status != .requiresApproval { msg = (error as NSError).localizedDescription }
            }
            // macOS peut demander une validation dans Réglages Système › Ouverture
            if on && svc.status == .requiresApproval { SMAppService.openSystemSettingsLoginItems() }
        }
        var r: [String: Any] = ["on": svc.status == .enabled]
        if !msg.isEmpty { r["error"] = msg }
        return r
    }
}

/// Petit journal de fonctionnement (lancement, serveur Wi-Fi, synchros reçues) pour comprendre un souci :
/// ~/Library/Application Support/Me/journal.txt — jamais de données personnelles dedans.
enum Journal {
    private static let queue = DispatchQueue(label: "me.journal", qos: .utility)
    static func write(_ line: String) {
        let stamp = ISO8601DateFormatter.string(from: Date(), timeZone: .current, formatOptions: [.withFullDate, .withFullTime, .withSpaceBetweenDateAndTime])
        let text = "\(stamp)  \(line)\n"
        queue.async {
            let fm = FileManager.default
            try? fm.createDirectory(at: Store.dir, withIntermediateDirectories: true)
            let file = Store.dir.appendingPathComponent("journal.txt")
            // on garde les 200 derniers ko
            if let size = (try? fm.attributesOfItem(atPath: file.path))?[.size] as? Int, size > 200_000,
               let data = try? Data(contentsOf: file) {
                try? data.suffix(100_000).write(to: file, options: .atomic)
            }
            if let h = try? FileHandle(forWritingTo: file) {
                h.seekToEndOfFile()
                h.write(Data(text.utf8))
                try? h.close()
            } else {
                try? Data(text.utf8).write(to: file, options: .atomic)
            }
        }
    }
}

/// Copie de sécurité des données sur le disque : ~/Library/Application Support/Me
/// (en plus du stockage du navigateur intégré), + une sauvegarde par jour gardée 14 jours.
enum Store {
    static var dir: URL {
        let base = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        return base.appendingPathComponent("Me", isDirectory: true)
    }

    static func persist(_ b: [String: Any]) -> Bool {
        guard let state = b["state"] as? String, !state.isEmpty else { return false }
        let fm = FileManager.default
        let backups = dir.appendingPathComponent("Sauvegardes", isDirectory: true)
        try? fm.createDirectory(at: backups, withIntermediateDirectories: true)
        let doc: [String: Any] = ["v": 1, "savedAt": Date().timeIntervalSince1970,
                                  "state": state, "sync": b["sync"] as? String ?? "", "dev": b["dev"] as? String ?? ""]
        guard let data = try? JSONSerialization.data(withJSONObject: doc) else { return false }
        let file = dir.appendingPathComponent("donnees.json")
        do { try data.write(to: file, options: [.atomic]) } catch { return false }
        try? fm.setAttributes([.posixPermissions: 0o600], ofItemAtPath: file.path)
        // sauvegarde du jour (la première écriture de la journée)
        let f = DateFormatter()
        f.dateFormat = "yyyy-MM-dd"
        f.locale = Locale(identifier: "en_US_POSIX")
        let today = backups.appendingPathComponent("donnees-\(f.string(from: Date())).json")
        if !fm.fileExists(atPath: today.path) {
            try? data.write(to: today, options: [.atomic])
            try? fm.setAttributes([.posixPermissions: 0o600], ofItemAtPath: today.path)
            let all = ((try? fm.contentsOfDirectory(atPath: backups.path)) ?? []).filter { $0.hasPrefix("donnees-") }.sorted()
            for old in all.dropLast(14) { try? fm.removeItem(at: backups.appendingPathComponent(old)) }
        }
        return true
    }

    /// récupération ponctuelle : si recuperer.json existe, on le donne à la page une seule fois (puis il est renommé)
    static func recover() -> Any? {
        let f = dir.appendingPathComponent("recuperer.json")
        guard let s = try? String(contentsOf: f, encoding: .utf8), !s.isEmpty else { return nil }
        try? FileManager.default.moveItem(at: f, to: dir.appendingPathComponent("recuperer-fait.json"))
        return s
    }

    // PDF d'origine des livres : gardé sur le disque pour être servi à l'iPhone sur le Wi-Fi local
    static var pdfDir: URL { dir.appendingPathComponent("pdf", isDirectory: true) }
    private static func pdfSafeId(_ id: String) -> String {
        return String(id.unicodeScalars.filter { CharacterSet.alphanumerics.contains($0) || $0 == "_" || $0 == "-" })
    }
    static func pdfStore(_ id: String, _ b64: String) -> Bool {
        let safe = pdfSafeId(id)
        guard !safe.isEmpty, !b64.isEmpty, let data = Data(base64Encoded: b64) else { return false }
        let fm = FileManager.default
        try? fm.createDirectory(at: pdfDir, withIntermediateDirectories: true)
        let f = pdfDir.appendingPathComponent(safe + ".pdf")
        do { try data.write(to: f, options: [.atomic]) } catch { return false }
        try? fm.setAttributes([.posixPermissions: 0o600], ofItemAtPath: f.path)
        return true
    }
    /// renvoie le PDF encodé en base64 (texte), ou nil s'il n'existe pas
    static func pdfBase64(_ id: String) -> Data? {
        let safe = pdfSafeId(id)
        guard !safe.isEmpty, let data = try? Data(contentsOf: pdfDir.appendingPathComponent(safe + ".pdf")) else { return nil }
        return Data(data.base64EncodedString().utf8)
    }

    static func restore() -> Any? {
        guard let data = try? Data(contentsOf: dir.appendingPathComponent("donnees.json")),
              let doc = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let state = doc["state"] as? String, !state.isEmpty else { return nil }
        return ["state": state, "sync": doc["sync"] as? String ?? "", "dev": doc["dev"] as? String ?? ""]
    }
}

/// Vidéos et pages (traduction) dans une fenêtre de Me.
extension AppDelegate {
    func openViewer(_ b: [String: Any]) {
        guard let s = b["url"] as? String, let url = URL(string: s), ["http", "https"].contains(url.scheme?.lowercased() ?? "") else { return }
        let video = (b["embed"] as? Bool ?? false) || (b["file"] as? Bool ?? false)
        MeViewer.window?.close()
        let size = video ? NSRect(x: 0, y: 0, width: 880, height: 495) : NSRect(x: 0, y: 0, width: 900, height: 760)
        let cfg = WKWebViewConfiguration()
        cfg.mediaTypesRequiringUserActionForPlayback = []
        cfg.preferences.isElementFullscreenEnabled = true
        let web = WKWebView(frame: size, configuration: cfg)
        let win = NSWindow(contentRect: size, styleMask: [.titled, .closable, .resizable, .miniaturizable], backing: .buffered, defer: false)
        win.title = video ? "Me · Vidéo" : "Me · Traduction"
        win.isReleasedWhenClosed = false
        win.contentView = web
        win.center()
        if b["embed"] as? Bool ?? false {
            web.loadHTMLString(MeViewer.player(url), baseURL: URL(string: "https://com.theo.me/"))
        } else {
            web.load(URLRequest(url: url))
        }
        MeViewer.window = win
        // à la fermeture, on vide la page pour couper le son
        NotificationCenter.default.addObserver(forName: NSWindow.willCloseNotification, object: win, queue: .main) { _ in
            web.loadHTMLString("", baseURL: nil)
        }
        win.makeKeyAndOrderFront(nil)
    }
}

enum MeViewer {
    static var window: NSWindow?
    static func player(_ url: URL) -> String {
        let src = url.absoluteString.replacingOccurrences(of: "\"", with: "%22")
        return "<!doctype html><meta name=viewport content='width=device-width,initial-scale=1'><body style='margin:0;background:#000'>"
            + "<iframe src=\"\(src)\" style='border:0;position:fixed;inset:0;width:100%;height:100%' allow='autoplay; fullscreen; encrypted-media; picture-in-picture' referrerpolicy='strict-origin-when-cross-origin' allowfullscreen></iframe>"
    }
}
