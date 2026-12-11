// Minuteur flottant (PiP) : pendant une session de focus, le temps restant reste visible
// par-dessus toutes les apps, dans tous les espaces et même en plein écran. Rouge, et un
// petit « pop » à chaque minute écoulée. Déplaçable, se range tout seul au prochain lancement.
import AppKit

final class FocusPip: NSObject {
    private var panel: NSPanel?
    private var pill: PipPill?
    private var timer: Timer?
    private var active = false, running = false, endAt = 0.0, remain = 0.0, label = ""
    private var lastShownSecs = -1

    override init() {
        super.init()
        // si macOS masque la pastille (changement d'app, d'espace, réveil…), on la refait passer devant
        let nc = NSWorkspace.shared.notificationCenter
        nc.addObserver(self, selector: #selector(reassert), name: NSWorkspace.activeSpaceDidChangeNotification, object: nil)
        nc.addObserver(self, selector: #selector(reassert), name: NSWorkspace.didActivateApplicationNotification, object: nil)
        nc.addObserver(self, selector: #selector(reassert), name: NSWorkspace.didWakeNotification, object: nil)
        NotificationCenter.default.addObserver(self, selector: #selector(reassert), name: NSApplication.didResignActiveNotification, object: nil)
    }

    @objc private func reassert() {
        guard active, let p = panel else { return }
        p.orderFrontRegardless()
    }

    /// reçoit l'état du focus (mêmes données que la barre des menus)
    func setFocus(_ b: [String: Any]) {
        active = b["active"] as? Bool ?? false
        running = b["running"] as? Bool ?? false
        endAt = (b["endAt"] as? NSNumber)?.doubleValue ?? 0
        remain = (b["remain"] as? NSNumber)?.doubleValue ?? 0
        label = (b["label"] as? String ?? "").replacingOccurrences(of: "Focus · ", with: "")
        if label.isEmpty || label == "Session de focus" { label = "" }
        timer?.invalidate(); timer = nil
        guard active else { hide(); return }
        show()
        if running {
            let t = Timer(timeInterval: 1, target: self, selector: #selector(tick), userInfo: nil, repeats: true)
            RunLoop.main.add(t, forMode: .common)
            timer = t
        }
        lastShownSecs = -1
        tick()
    }

    private func currentSecs() -> Int {
        let s = running ? max(0, (endAt - Date().timeIntervalSince1970 * 1000) / 1000) : remain
        return Int(s.rounded(.up))
    }

    @objc private func tick() {
        guard active, let pill = pill else { return }
        if let p = panel, !p.isVisible { p.orderFrontRegardless() }   // filet de sécurité chaque seconde
        let s = currentSecs()
        let prev = lastShownSecs
        lastShownSecs = s
        pill.setTime(String(format: "%d:%02d", s / 60, s % 60), running: running, label: label)
        // « pop » quand on passe un cap de minute (ex. 1:00 → 0:59, la minute affichée change)
        if running, prev > 0, s > 0, prev / 60 != s / 60 { pill.pop() }
        if running && s <= 0 { timer?.invalidate(); timer = nil }
    }

    // MARK: fenêtre flottante
    private func show() {
        if panel == nil { build() }
        panel?.orderFrontRegardless()
    }

    private func hide() {
        timer?.invalidate(); timer = nil
        panel?.orderOut(nil)
    }

    private func build() {
        let pill = PipPill(frame: NSRect(x: 0, y: 0, width: 128, height: 48))
        pill.onTap = { NSApp.sendAction(#selector(AppDelegate.showWindow), to: nil, from: nil) }
        let p = NSPanel(contentRect: pill.frame, styleMask: [.borderless, .nonactivatingPanel],
                        backing: .buffered, defer: false)
        p.isFloatingPanel = true
        p.level = .statusBar
        p.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .stationary, .ignoresCycle]
        p.backgroundColor = .clear
        p.isOpaque = false
        p.hasShadow = true
        p.isMovableByWindowBackground = true
        p.hidesOnDeactivate = false   // reste quand une autre app passe devant
        p.canHide = false             // reste même si on masque Me (⌘H) ou qu'on change d'app
        p.contentView = pill
        p.setFrameAutosaveName("MeFocusPip")
        // par défaut : en haut à droite de l'écran principal
        if p.frame.origin == .zero, let vis = NSScreen.main?.visibleFrame {
            p.setFrameOrigin(NSPoint(x: vis.maxX - pill.frame.width - 24, y: vis.maxY - pill.frame.height - 24))
        }
        panel = p
        self.pill = pill
    }
}

/// La pastille rouge : point qui pulse, minuteur en chiffres fixes, et le nom de la tâche.
private final class PipPill: NSView {
    var onTap: (() -> Void)?
    private let dot = CALayer()
    private let time = NSTextField(labelWithString: "0:00")
    private let name = NSTextField(labelWithString: "")
    private var dragged = false

    override init(frame: NSRect) {
        super.init(frame: frame)
        wantsLayer = true
        guard let root = layer else { return }
        root.backgroundColor = NSColor(srgbRed: 0.90, green: 0.17, blue: 0.17, alpha: 0.97).cgColor
        root.cornerRadius = 15
        root.cornerCurve = .continuous
        root.shadowColor = NSColor.black.cgColor
        root.shadowOpacity = 0.28
        root.shadowRadius = 10
        root.shadowOffset = CGSize(width: 0, height: -3)

        dot.backgroundColor = NSColor.white.cgColor
        dot.frame = CGRect(x: 15, y: 20, width: 8, height: 8)
        dot.cornerRadius = 4
        root.addSublayer(dot)

        time.font = NSFont.monospacedDigitSystemFont(ofSize: 18, weight: .semibold)
        time.textColor = .white
        time.backgroundColor = .clear
        time.isBordered = false
        time.isEditable = false
        time.alignment = .left
        addSubview(time)

        name.font = NSFont.systemFont(ofSize: 10, weight: .medium)
        name.textColor = NSColor(white: 1, alpha: 0.72)
        name.backgroundColor = .clear
        name.isBordered = false
        name.isEditable = false
        name.lineBreakMode = .byTruncatingTail
        addSubview(name)
        startBreathing()
    }
    required init?(coder: NSCoder) { nil }

    func setTime(_ t: String, running: Bool, label: String) {
        time.stringValue = running ? t : "⏸ " + t
        name.stringValue = label
        name.isHidden = label.isEmpty
        dot.opacity = running ? 1 : 0.35
        layoutPill()
    }

    private func layoutPill() {
        let hasName = !name.isHidden
        time.sizeToFit()
        let tx: CGFloat = 32
        let w = max(112, tx + time.frame.width + 16)
        if abs(w - bounds.width) > 0.5 {
            var f = window?.frame ?? frame
            f.size.width = w
            setFrameSize(NSSize(width: w, height: 48))
            window?.setFrame(f, display: true)
        }
        time.frame = NSRect(x: tx, y: hasName ? 20 : 13, width: time.frame.width, height: 22)
        name.frame = NSRect(x: tx, y: 7, width: bounds.width - tx - 12, height: 13)
        dot.frame = CGRect(x: 15, y: bounds.height / 2 - 4, width: 8, height: 8)
    }

    /// pulsation douce et continue du point (le minuteur « vit »)
    private func startBreathing() {
        let a = CABasicAnimation(keyPath: "opacity")
        a.fromValue = 1.0; a.toValue = 0.3
        a.duration = 1.1; a.autoreverses = true
        a.repeatCount = .infinity
        a.timingFunction = CAMediaTimingFunction(name: .easeInEaseOut)
        dot.add(a, forKey: "breathe")
    }

    /// « pop » à chaque minute : la pastille gonfle brièvement
    func pop() {
        guard let root = layer else { return }
        let s = CAKeyframeAnimation(keyPath: "transform.scale")
        s.values = [1.0, 1.14, 0.98, 1.0]
        s.keyTimes = [0, 0.4, 0.75, 1]
        s.duration = 0.42
        s.timingFunction = CAMediaTimingFunction(name: .easeOut)
        root.add(s, forKey: "pop")
        // petit éclat blanc
        let bg = CABasicAnimation(keyPath: "backgroundColor")
        bg.fromValue = NSColor(srgbRed: 1, green: 0.42, blue: 0.42, alpha: 1).cgColor
        bg.toValue = NSColor(srgbRed: 0.90, green: 0.17, blue: 0.17, alpha: 0.97).cgColor
        bg.duration = 0.5
        root.add(bg, forKey: "flash")
    }

    // clic (sans déplacement) → ramène la fenêtre de Me ; sinon on laisse déplacer la fenêtre
    override func mouseDown(with event: NSEvent) { dragged = false }
    override func mouseDragged(with event: NSEvent) {
        dragged = true
        window?.performDrag(with: event)
    }
    override func mouseUp(with event: NSEvent) { if !dragged { onTap?() } }
}
