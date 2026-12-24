import http.server,os,sys
R=os.path.abspath(sys.argv[1])+'/'
class H(http.server.BaseHTTPRequestHandler):
    def h(s,c): s.send_response(c); s.send_header('Access-Control-Allow-Origin','http://localhost:4400'); s.send_header('Access-Control-Allow-Methods','PUT'); s.send_header('Access-Control-Allow-Headers','content-type'); s.send_header('Access-Control-Allow-Private-Network','true'); s.end_headers()
    def do_OPTIONS(s): s.h(204)
    def do_PUT(s):
        p=os.path.normpath(R+s.path.lstrip('/')); assert p.startswith(R); os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'wb').write(s.rfile.read(int(s.headers['Content-Length']))); s.h(200)
    def log_message(s,*a): pass
http.server.ThreadingHTTPServer(('127.0.0.1',4401),H).serve_forever()
