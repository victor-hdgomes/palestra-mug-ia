#!/usr/bin/env python3
"""Servidor local do deck. Serve os arquivos estaticos da pasta site."""

import os
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        SimpleHTTPRequestHandler.end_headers(self)

    def do_GET(self):
        # na Vercel /links serve links.html; aqui faz o mesmo
        if self.path.split("?")[0] == "/links":
            self.path = "/links.html"
        return SimpleHTTPRequestHandler.do_GET(self)


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 4321
    server = ThreadingHTTPServer(("127.0.0.1", port), partial(Handler, directory=HERE))
    sys.stderr.write("deck em http://localhost:%d\n" % port)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
