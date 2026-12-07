"""Fluente - servidor local. Corre: python server.py  (abre http://localhost:8765)"""
import http.server, json, os, sys, threading, webbrowser
PORT = 8765
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'app')
SAVE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'progresso.json')

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(self, *a): pass
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def do_GET(self):
        if self.path.startswith('/api/progress'):
            data = open(SAVE, 'rb').read() if os.path.exists(SAVE) else b'null'
            self.send_response(200); self.send_header('Content-Type', 'application/json'); self.end_headers(); self.wfile.write(data); return
        super().do_GET()
    def do_POST(self):
        if self.path.startswith('/api/progress'):
            n = int(self.headers.get('Content-Length', 0)); body = self.rfile.read(n)
            json.loads(body)  # valida
            tmp = SAVE + '.tmp'; open(tmp, 'wb').write(body); os.replace(tmp, SAVE)
            self.send_response(204); self.end_headers(); return
        self.send_error(404)

if __name__ == '__main__':
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), H)
    url = f'http://localhost:{PORT}'
    print(f'Fluente a correr em {url}\nO teu progresso fica em: {SAVE}\nPara fechar, fecha esta janela (ou Ctrl+C).')
    if '--no-browser' not in sys.argv: threading.Timer(0.8, lambda: webbrowser.open(url)).start()
    try: srv.serve_forever()
    except KeyboardInterrupt: pass
