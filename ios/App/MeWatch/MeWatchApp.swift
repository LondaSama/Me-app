import SwiftUI
import WatchConnectivity

// App Watch « Me » : juste les tâches du jour + le mode focus.
// Les données arrivent de l'iPhone par WatchConnectivity (applicationContext).
// Cocher une tâche renvoie l'info à l'iPhone, qui met à jour l'app et resynchronise.

struct WTask: Identifiable, Equatable {
    let id: String
    let title: String
    let block: String
    var done: Bool
}

struct WFocus: Equatable {
    var active: Bool = false
    var label: String = ""
    var running: Bool = false
    var endAt: Double = 0   // ms epoch
}

final class Store: NSObject, ObservableObject, WCSessionDelegate {
    static let shared = Store()
    @Published var tasks: [WTask] = []
    @Published var focus = WFocus()
    @Published var updatedAt: Double = 0

    func start() {
        guard WCSession.isSupported() else { return }
        let s = WCSession.default
        s.delegate = self
        s.activate()
        apply(s.receivedApplicationContext)
    }

    private func apply(_ ctx: [String: Any]) {
        guard !ctx.isEmpty else { return }
        let rawTasks = ctx["tasks"] as? [[String: Any]] ?? []
        let t = rawTasks.map { d in
            WTask(id: d["id"] as? String ?? "",
                  title: d["title"] as? String ?? "",
                  block: d["block"] as? String ?? "",
                  done: (d["done"] as? NSNumber)?.boolValue ?? false)
        }.filter { !$0.id.isEmpty }
        var f = WFocus()
        if let fd = ctx["focus"] as? [String: Any] {
            f.active = (fd["active"] as? NSNumber)?.boolValue ?? false
            f.label = fd["label"] as? String ?? "Focus"
            f.running = (fd["running"] as? NSNumber)?.boolValue ?? false
            f.endAt = (fd["endAt"] as? NSNumber)?.doubleValue ?? 0
        }
        let at = (ctx["at"] as? NSNumber)?.doubleValue ?? 0
        DispatchQueue.main.async {
            self.tasks = t
            self.focus = f
            self.updatedAt = at
        }
    }

    // Cocher/décocher une tâche → prévenir l'iPhone, et refléter tout de suite sur la montre.
    func toggle(_ task: WTask) {
        if let i = tasks.firstIndex(of: task) { tasks[i].done.toggle() }
        send(["action": "toggle", "id": task.id])
    }

    private func send(_ msg: [String: Any]) {
        let s = WCSession.default
        if s.activationState == .activated && s.isReachable {
            s.sendMessage(msg, replyHandler: nil, errorHandler: { _ in
                try? s.transferUserInfo(msg) as Void
            })
        } else {
            s.transferUserInfo(msg)
        }
    }

    // WCSessionDelegate
    func session(_ session: WCSession, activationDidCompleteWith activationState: WCSessionActivationState, error: Error?) {
        apply(session.receivedApplicationContext)
    }
    func session(_ session: WCSession, didReceiveApplicationContext applicationContext: [String: Any]) {
        apply(applicationContext)
    }
}

@main
struct MeWatchApp: App {
    @WKApplicationDelegateAdaptor private var delegate: WatchDelegate
    var body: some Scene {
        WindowGroup { RootView() }
    }
}

final class WatchDelegate: NSObject, WKApplicationDelegate {
    func applicationDidFinishLaunching() { Store.shared.start() }
}

struct RootView: View {
    @ObservedObject var store = Store.shared
    var body: some View {
        TabView {
            TasksView(store: store)
            FocusView(store: store)
        }
        .tabViewStyle(.page)
    }
}

struct TasksView: View {
    @ObservedObject var store: Store
    var body: some View {
        NavigationStack {
            Group {
                if store.tasks.isEmpty {
                    VStack(spacing: 6) {
                        Image(systemName: "checklist").font(.title2).foregroundStyle(.secondary)
                        Text("Aucune tâche aujourd'hui").font(.footnote).foregroundStyle(.secondary)
                            .multilineTextAlignment(.center)
                    }.padding()
                } else {
                    List {
                        ForEach(store.tasks) { t in
                            Button { store.toggle(t) } label: {
                                HStack(spacing: 10) {
                                    Image(systemName: t.done ? "checkmark.circle.fill" : "circle")
                                        .foregroundStyle(t.done ? Color.green : Color.secondary)
                                    VStack(alignment: .leading, spacing: 2) {
                                        Text(t.title).strikethrough(t.done).foregroundStyle(t.done ? .secondary : .primary)
                                        if !t.block.isEmpty {
                                            Text(t.block).font(.caption2).foregroundStyle(.secondary)
                                        }
                                    }
                                    Spacer()
                                }
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
            }
            .navigationTitle("Aujourd'hui")
        }
    }
}

struct FocusView: View {
    @ObservedObject var store: Store
    @State private var now = Date()
    private let tick = Timer.publish(every: 1, on: .main, in: .common).autoconnect()
    var body: some View {
        VStack(spacing: 10) {
            if store.focus.active {
                Text(store.focus.label.isEmpty ? "Focus" : store.focus.label)
                    .font(.headline).multilineTextAlignment(.center)
                Text(remain()).font(.system(size: 40, weight: .bold, design: .rounded))
                    .monospacedDigit()
                Text(store.focus.running ? "en cours" : "en pause").font(.caption2).foregroundStyle(.secondary)
            } else {
                Image(systemName: "timer").font(.largeTitle).foregroundStyle(.secondary)
                Text("Aucun focus en cours").font(.footnote).foregroundStyle(.secondary)
                Text("Lance-le depuis l'iPhone").font(.caption2).foregroundStyle(.secondary)
            }
        }
        .padding()
        .onReceive(tick) { now = $0 }
    }
    private func remain() -> String {
        let end = store.focus.endAt / 1000.0
        var s = Int(end - now.timeIntervalSince1970)
        if s < 0 { s = 0 }
        return String(format: "%d:%02d", s / 60, s % 60)
    }
}
