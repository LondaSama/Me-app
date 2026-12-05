// Me dans la barre des menus : l'anneau, le compte à rebours du focus, l'état de la synchro.
import AppKit

final class StatusBar: NSObject {
    private let item = NSStatusBar.system.statusItem(withLength: NSStatusItem.variableLength)
    private let menu = NSMenu()
    private let focusLine = NSMenuItem(title: "", action: nil, keyEquivalent: "")
    private let syncLine = NSMenuItem(title: "Synchro : …", action: nil, keyEquivalent: "")
    private weak var app: AppDelegate?
    private var active = false, running = false, endAt = 0.0, remain = 0.0, label = ""
    private var timer: Timer?

    init(app: AppDelegate) {
        self.app = app
        super.init()
        if let b = item.button {
            b.image = StatusBar.ring()
            b.imagePosition = .imageLeading
            b.toolTip = "Me"
        }
        let open = NSMenuItem(title: "Ouvrir Me", action: #selector(AppDelegate.showWindow), keyEquivalent: "")
        open.target = app
        menu.addItem(open)
        menu.addItem(.separator())
        focusLine.isEnabled = false
        focusLine.isHidden = true
        menu.addItem(focusLine)
        syncLine.isEnabled = false
        menu.addItem(syncLine)
        let sync = NSMenuItem(title: "Synchroniser maintenant", action: #selector(AppDelegate.syncNow), keyEquivalent: "")
        sync.target = app
        menu.addItem(sync)
        menu.addItem(.separator())
        menu.addItem(NSMenuItem(title: "Quitter Me", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q"))
        menu.autoenablesItems = false
        item.menu = menu
    }

    func setSync(_ text: String) { syncLine.title = text }

    func setFocus(_ b: [String: Any]) {
        active = b["active"] as? Bool ?? false
        running = b["running"] as? Bool ?? false
        endAt = (b["endAt"] as? NSNumber)?.doubleValue ?? 0
        remain = (b["remain"] as? NSNumber)?.doubleValue ?? 0
        label = b["label"] as? String ?? ""
        timer?.invalidate()
        timer = nil
        if active && running {
            let t = Timer(timeInterval: 1, target: self, selector: #selector(update), userInfo: nil, repeats: true)
            RunLoop.main.add(t, forMode: .common)
            timer = t
        }
        update()
    }

    @objc private func update() {
        guard let b = item.button else { return }
        guard active else {
            b.title = ""
            focusLine.isHidden = true
            return
        }
        let secs = running ? max(0, (endAt - Date().timeIntervalSince1970 * 1000) / 1000) : remain
        let s = Int(secs.rounded(.up))
        let t = String(format: "%d:%02d", s / 60, s % 60)
        b.title = running ? " " + t : " ⏸ " + t
        b.font = NSFont.monospacedDigitSystemFont(ofSize: NSFont.systemFontSize, weight: .regular)
        let what = label.replacingOccurrences(of: "Focus · ", with: "")
        focusLine.title = (running ? "Focus en cours · " : "Focus en pause · ") + t + (what.isEmpty || what == "Session de focus" ? "" : " · " + what)
        focusLine.isHidden = false
        if running && s <= 0 { timer?.invalidate(); timer = nil }
    }

    /// l'anneau de Me (même dessin que l'icône), en image « modèle » qui suit le thème de la barre des menus
    static func ring() -> NSImage {
        let img = NSImage(size: NSSize(width: 18, height: 18), flipped: false) { _ in
            let c = NSPoint(x: 9, y: 9), r: CGFloat = 6.4
            let arc = NSBezierPath()
            arc.appendArc(withCenter: c, radius: r, startAngle: -66, endAngle: 246, clockwise: false)   // ouvert en bas
            arc.lineWidth = 2.3
            arc.lineCapStyle = .round
            NSColor.black.setStroke()
            arc.stroke()
            let a = 60.0 * Double.pi / 180, d: CGFloat = 4.4
            let p = NSPoint(x: c.x + r * CGFloat(cos(a)), y: c.y + r * CGFloat(sin(a)))
            NSColor.black.setFill()
            NSBezierPath(ovalIn: NSRect(x: p.x - d / 2, y: p.y - d / 2, width: d, height: d)).fill()
            return true
        }
        img.isTemplate = true
        return img
    }
}
