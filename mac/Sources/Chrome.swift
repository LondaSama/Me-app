// Fenêtre façon Notion : la page occupe toute la fenêtre (barre latérale jusqu'en haut),
// les boutons de fenêtre flottent en haut à gauche, à la hauteur de la barre du haut de la page.
import AppKit
import WebKit

/// Contenu de la fenêtre : la page web sur toute la surface, et par-dessus une bande invisible
/// de la hauteur de la barre de titre, qui déplace la fenêtre (la page n'y met rien de cliquable).
final class ChromeView: NSView {
    let strip = DragStrip()

    init(web: NSView) {
        super.init(frame: NSRect(x: 0, y: 0, width: 1180, height: 780))
        web.frame = bounds
        web.autoresizingMask = [.width, .height]
        addSubview(web)
        strip.autoresizingMask = [.width, .minYMargin]   // reste collée en haut quand la fenêtre change de taille
        strip.isHidden = true
        addSubview(strip)
    }

    required init?(coder: NSCoder) { nil }

    func setStrip(height: CGFloat) {
        strip.frame = NSRect(x: 0, y: bounds.height - height, width: bounds.width, height: height)
        strip.isHidden = height <= 0
    }
}

/// Glisser = déplacer la fenêtre ; double-clic = réglage de macOS (agrandir, placer dans le Dock ou rien)
final class DragStrip: NSView {
    override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }
    override var mouseDownCanMoveWindow: Bool { false }   // c'est mouseDown qui déplace : un seul mécanisme

    override func mouseDown(with event: NSEvent) {
        guard let w = window else { return }
        if event.clickCount >= 2 {
            switch UserDefaults.standard.string(forKey: "AppleActionOnDoubleClick") ?? "Maximize" {
            case "Minimize": w.performMiniaturize(nil)
            case "None": break
            default: w.performZoom(nil)
            }
            return
        }
        w.performDrag(with: event)
    }
}

extension WKWebView {
    /// La page passe sous la barre de titre : pas de marge ajoutée automatiquement par WebKit.
    func disableAutomaticInsets() {
        let sel = NSSelectorFromString("_setAutomaticallyAdjustsContentInsets:")
        if responds(to: sel) {
            typealias Setter = @convention(c) (AnyObject, Selector, Bool) -> Void
            unsafeBitCast(method(for: sel), to: Setter.self)(self, sel, false)
        }
        if #available(macOS 26.0, *) { obscuredContentInsets = NSEdgeInsets(top: 0, left: 0, bottom: 0, right: 0) }
    }
}
