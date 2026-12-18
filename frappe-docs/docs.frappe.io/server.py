from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os

PORT = 8105
DIRECTORY = "/home/haggag/docs_import/frappe-docs/docs.frappe.io"


class CleanHTMLHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        fs_path = super().translate_path(path)
        if not os.path.exists(fs_path) and os.path.exists(fs_path + ".html"):
            return fs_path + ".html"
        return fs_path


if __name__ == "__main__":
    handler = partial(CleanHTMLHandler, directory=DIRECTORY)
    server = ThreadingHTTPServer(("0.0.0.0", PORT), handler)
    print(f"Serving {DIRECTORY} on port {PORT}")
    server.serve_forever()