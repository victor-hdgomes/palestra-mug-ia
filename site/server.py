#!/usr/bin/env python3
"""Servidor do deck.

Serve os arquivos estáticos e expõe /api/raffle, onde o script do LinkedIn
deposita os nomes dos participantes e o slide de sorteio vai buscar.
"""

import json
import os
import sys
import threading
import time
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))

STATE = {"url": "", "names": [], "ts": 0, "source": ""}
LOCK = threading.Lock()


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        if "/api/raffle" in self.path:
            sys.stderr.write("[raffle] %s %s\n" % (self.command, self.path))

    # ---------- CORS ----------
    def _cors(self):
        origin = self.headers.get("Origin", "*")
        self.send_header("Access-Control-Allow-Origin", origin)
        self.send_header("Vary", "Origin")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        # exigido pelo Chrome quando uma página pública chama a rede local
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Access-Control-Max-Age", "600")

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.end_headers()

    def _json(self, payload, code=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self._cors()
        self.end_headers()
        self.wfile.write(body)

    # ---------- rotas ----------
    def do_GET(self):
        if self.path.split("?")[0] == "/api/raffle":
            with LOCK:
                self._json(dict(STATE))
            return
        return SimpleHTTPRequestHandler.do_GET(self)

    def do_POST(self):
        if self.path.split("?")[0] != "/api/raffle":
            self.send_error(404)
            return

        length = int(self.headers.get("Content-Length") or 0)
        if length > 2_000_000:
            self._json({"ok": False, "error": "payload grande demais"}, 413)
            return

        try:
            data = json.loads(self.rfile.read(length) or b"{}")
        except Exception as exc:
            self._json({"ok": False, "error": "json inválido: %s" % exc}, 400)
            return

        names = data.get("names") or []
        if not isinstance(names, list):
            self._json({"ok": False, "error": "names precisa ser lista"}, 400)
            return

        clean, seen = [], set()
        for raw in names:
            if not isinstance(raw, str):
                continue
            name = " ".join(raw.split()).strip()
            if not name or len(name) > 80:
                continue
            key = name.lower()
            if key in seen:
                continue
            seen.add(key)
            clean.append(name)

        with LOCK:
            STATE["names"] = clean
            STATE["url"] = str(data.get("url") or "")[:500]
            STATE["source"] = str(data.get("source") or "linkedin")[:40]
            STATE["ts"] = int(time.time() * 1000)

        sys.stderr.write("[raffle] %d participantes recebidos\n" % len(clean))
        self._json({"ok": True, "count": len(clean)})


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 4321
    handler = partial(Handler, directory=HERE)
    server = ThreadingHTTPServer(("127.0.0.1", port), handler)
    sys.stderr.write("deck em http://localhost:%d\n" % port)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
