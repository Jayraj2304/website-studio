"""Serves the finished build (out/) on this computer and the home network.
Copy into the scripts/ folder of the site, then: python scripts/serve.py [port]"""
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class Handler(SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    timeout = 30
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.webp': 'image/webp', '.woff2': 'font/woff2', '.js': 'text/javascript'}

    def translate_path(self, path):
        p = Path(super().translate_path(path))
        # Next asks for __next.a.b.txt, a build made on Windows holds __next.a/b.txt
        if p.name.startswith('__next.') and not p.exists():
            _, first, *rest = p.name.removesuffix('.txt').split('.')
            if rest:
                p = p.parent.joinpath(f'__next.{first}', *rest[:-1], f'{rest[-1]}.txt')
        return str(p) + ('/' if path.split('?')[0].endswith('/') else '')

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')  # a refresh always shows the latest build
        super().end_headers()

    def log_message(self, *args):
        pass


class Server(ThreadingHTTPServer):
    request_queue_size = 128  # the default of 5 drops scripts and fonts when a page loads
    daemon_threads = True


if __name__ == '__main__':
    out = str(Path(__file__).resolve().parent.parent / 'out')
    Server(('0.0.0.0', int(sys.argv[1]) if len(sys.argv) > 1 else 3002), lambda *a: Handler(*a, directory=out)).serve_forever()
