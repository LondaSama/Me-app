// Petit serveur HTTP sur le réseau local (port 47470) : l'iPhone y envoie sa synchro, chiffrée.
// Le contenu est illisible sans la clé de jumelage (donnée par le QR code) : le serveur ne fait que transmettre au JS.
import Foundation
import Network

final class LanServer {
    static let port: UInt16 = 47470
    private(set) var state = "starting"
    /// corps de la requête → réponse (appelé sur le fil principal)
    var onRequest: ((String, @escaping (String) -> Void) -> Void)?
    private var listener: NWListener?
    // priorité « utilisateur » : la synchro de l'iPhone ne doit pas attendre derrière des tâches de fond
    private let queue = DispatchQueue(label: "me.lan", qos: .userInitiated)
    private var retries = 0

    func start() {
        listener?.cancel()
        do {
            let params = NWParameters.tcp
            params.allowLocalEndpointReuse = true
            let l = try NWListener(using: params, on: NWEndpoint.Port(rawValue: LanServer.port)!)
            l.stateUpdateHandler = { [weak self] st in
                DispatchQueue.main.async {
                    guard let self = self else { return }
                    switch st {
                    case .ready: self.state = "ok"; self.retries = 0
                    case .failed(let e): self.state = "erreur : \(e.localizedDescription)"; self.retry()
                    case .waiting(let e): self.state = "en attente : \(e.localizedDescription)"
                    default: return
                    }
                    Journal.write("serveur Wi-Fi local (port \(LanServer.port)) : \(self.state)")
                }
            }
            l.newConnectionHandler = { [weak self] c in self?.accept(c) }
            l.start(queue: queue)
            listener = l
        } catch {
            state = "erreur : \(error.localizedDescription)"
            Journal.write("serveur Wi-Fi local : \(state)")
            retry()
        }
    }

    private func retry() {
        retries += 1
        let delay = Double(min(60, 5 * retries))
        DispatchQueue.main.asyncAfter(deadline: .now() + delay) { [weak self] in self?.start() }
    }

    private func accept(_ c: NWConnection) {
        HTTPConn(c, queue: queue) { [weak self] req, respond in
            self?.route(req, respond) ?? respond(503, "text/plain", Data())
        }.start()
    }

    private func route(_ r: HTTPReq, _ respond: @escaping (Int, String, Data) -> Void) {
        // PDF d'un livre, servi à l'iPhone sur le Wi-Fi local (base64)
        if r.method == "GET", r.path.hasPrefix("/me/pdf/") {
            let id = String(r.path.dropFirst("/me/pdf/".count))
            if let b64 = Store.pdfBase64(id) { respond(200, "text/plain; charset=utf-8", b64) }
            else { respond(404, "text/plain", Data("absent".utf8)) }
            return
        }
        switch (r.method, r.path) {
        case ("OPTIONS", _):
            respond(204, "text/plain", Data())
        case ("GET", "/me/ping"), ("GET", "/"):
            respond(200, "application/json", Data("{\"ok\":true,\"app\":\"me\"}".utf8))
        case ("POST", "/me/sync"):
            let body = String(data: r.body, encoding: .utf8) ?? ""
            let t0 = Date()
            DispatchQueue.main.async { [weak self] in
                guard let h = self?.onRequest else { respond(503, "application/json", Data("{\"error\":\"starting\"}".utf8)); return }
                h(body) { out in
                    respond(200, "application/json; charset=utf-8", Data(out.utf8))
                    let err = out.hasPrefix("{\"error\"") ? " " + out.prefix(40) : ""
                    Journal.write(String(format: "synchro reçue de %@ : %d ko, %.2f s%@", r.peer, body.utf8.count / 1024, Date().timeIntervalSince(t0), err))
                }
            }
        default:
            respond(404, "text/plain", Data("introuvable".utf8))
        }
    }
}

struct HTTPReq {
    let method: String
    let path: String
    let body: Data
    var peer = ""

    /// nil tant que la requête n'est pas arrivée en entier
    static func parse(_ buf: Data) -> HTTPReq?? {
        guard let end = buf.range(of: Data("\r\n\r\n".utf8)) else { return buf.count > 64_000 ? .some(nil) : nil }
        guard let head = String(data: buf[buf.startIndex..<end.lowerBound], encoding: .isoLatin1) else { return .some(nil) }
        let lines = head.components(separatedBy: "\r\n")
        let first = lines[0].split(separator: " ")
        guard first.count >= 2 else { return .some(nil) }
        var length = 0
        for l in lines.dropFirst() {
            let kv = l.split(separator: ":", maxSplits: 1)
            if kv.count == 2, kv[0].trimmingCharacters(in: .whitespaces).lowercased() == "content-length" {
                length = Int(kv[1].trimmingCharacters(in: .whitespaces)) ?? 0
            }
        }
        if length < 0 || length > 20_000_000 { return .some(nil) }
        let start = end.upperBound
        guard buf.count - (start - buf.startIndex) >= length else { return nil }
        var path = String(first[1])
        if let q = path.firstIndex(of: "?") { path = String(path[..<q]) }
        return HTTPReq(method: String(first[0]).uppercased(), path: path, body: buf[start..<(start + length)])
    }
}

final class HTTPConn {
    private let c: NWConnection
    private let queue: DispatchQueue
    private let onRequest: (HTTPReq, @escaping (Int, String, Data) -> Void) -> Void
    private var buf = Data()
    private var keep: HTTPConn?
    private var answered = false

    init(_ c: NWConnection, queue: DispatchQueue, onRequest: @escaping (HTTPReq, @escaping (Int, String, Data) -> Void) -> Void) {
        self.c = c
        self.queue = queue
        self.onRequest = onRequest
    }

    func start() {
        keep = self
        c.stateUpdateHandler = { [weak self] st in
            switch st {
            case .failed, .cancelled: self?.keep = nil
            default: break
            }
        }
        c.start(queue: queue)
        receive()
        queue.asyncAfter(deadline: .now() + 30) { [weak self] in self?.c.cancel() }   // jamais plus de 30 s
    }

    private func receive() {
        c.receive(minimumIncompleteLength: 1, maximumLength: 256 * 1024) { [weak self] data, _, done, err in
            guard let self = self else { return }
            if let d = data, !d.isEmpty { self.buf.append(d) }
            switch HTTPReq.parse(self.buf) {
            case .some(.some(var req)):
                if case .hostPort(let host, _) = self.c.endpoint { req.peer = "\(host)".components(separatedBy: "%")[0] }
                self.onRequest(req) { code, type, body in self.send(code, type, body) }
            case .some(.none):
                self.send(400, "text/plain", Data("requête invalide".utf8))
            case .none:
                if done || err != nil { self.c.cancel() } else { self.receive() }
            }
        }
    }

    private func send(_ code: Int, _ type: String, _ body: Data) {
        queue.async {
            if self.answered { return }
            self.answered = true
            let reason = [200: "OK", 204: "No Content", 400: "Bad Request", 404: "Not Found", 503: "Service Unavailable"][code] ?? "OK"
            var head = "HTTP/1.1 \(code) \(reason)\r\n"
            head += "Content-Type: \(type)\r\nContent-Length: \(body.count)\r\nConnection: close\r\nCache-Control: no-store\r\n"
            head += "Access-Control-Allow-Origin: *\r\nAccess-Control-Allow-Methods: GET, POST, OPTIONS\r\n"
            head += "Access-Control-Allow-Headers: content-type\r\nAccess-Control-Allow-Private-Network: true\r\n\r\n"
            self.c.send(content: Data(head.utf8) + body, completion: .contentProcessed { [weak self] _ in self?.c.cancel() })
        }
    }
}
