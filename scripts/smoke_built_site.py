"""Start the built Next.js app and verify its routes and rendered local URLs."""

from html.parser import HTMLParser
from pathlib import Path
import socket
import subprocess
import sys
import tempfile
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urljoin, urlsplit, urlunsplit
from urllib.request import urlopen
import xml.etree.ElementTree as ET


ROOT = Path(__file__).resolve().parents[1]
SITEMAP = ROOT / "public/sitemap.xml"
APP = ROOT / "app"
TIMEOUT = 8


def free_port():
    with socket.socket() as server_socket:
        server_socket.bind(("127.0.0.1", 0))
        return server_socket.getsockname()[1]


def app_page_routes():
    routes = set()
    for page in APP.rglob("page.tsx"):
        relative = page.parent.relative_to(APP).parts
        if any("[" in part or (part.startswith("(") and part.endswith(")")) for part in relative):
            continue
        route = "/" + "/".join(relative)
        routes.add(route if route != "/." else "/")
    return routes


def public_routes():
    routes = app_page_routes()
    tree = ET.parse(SITEMAP)
    routes.update(
        urlsplit(element.text.strip()).path or "/"
        for element in tree.iter()
        if element.tag.endswith("loc") and element.text
    )
    return sorted(routes)


class LocalURLs(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.urls = set()

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if not value:
                continue
            if key in {"href", "src", "poster"}:
                self.urls.add(value)
            elif key == "srcset":
                self.urls.update(
                    candidate.strip().split()[0]
                    for candidate in value.split(",")
                    if candidate.strip()
                )


def request(url, read_body=False):
    try:
        with urlopen(url, timeout=TIMEOUT) as response:
            return response.status, response.geturl(), response.read() if read_body else b""
    except HTTPError as error:
        return error.code, error.geturl(), b""
    except URLError as error:
        return None, url, str(error).encode()


def check_response(url, base_origin, read_body=False):
    status, final_url, body = request(url, read_body=read_body)
    final = urlsplit(final_url)
    origin = urlsplit(base_origin)
    if status is None or not 200 <= status < 300:
        raise RuntimeError(f"HTTP {status or 'request error'}: {url} ({body[:200].decode(errors='replace')})")
    if (final.scheme, final.netloc) != (origin.scheme, origin.netloc):
        raise RuntimeError(f"local URL redirected off the smoke server: {url} -> {final_url}")
    return body


def rendered_local_urls(page_url, html, origin):
    parser = LocalURLs()
    parser.feed(html.decode(errors="replace"))
    local_origin = urlsplit(origin)
    urls = set()
    for value in parser.urls:
        absolute = urljoin(page_url, value)
        parsed = urlsplit(absolute)
        if parsed.scheme not in {"http", "https"} or parsed.netloc != local_origin.netloc:
            continue
        urls.add(urlunsplit((parsed.scheme, parsed.netloc, parsed.path or "/", parsed.query, "")))
    return urls


def run():
    port = free_port()
    origin = f"http://127.0.0.1:{port}"
    command = [
        str(ROOT / "node_modules/.bin/next"), "start",
        "--hostname", "127.0.0.1", "--port", str(port),
    ]
    with tempfile.TemporaryFile() as log:
        server = subprocess.Popen(command, cwd=ROOT, stdout=log, stderr=subprocess.STDOUT)
        try:
            deadline = time.monotonic() + 45
            while time.monotonic() < deadline:
                if server.poll() is not None:
                    raise RuntimeError(f"next start exited with status {server.returncode}")
                status, _, _ = request(origin + "/")
                if status is not None and 200 <= status < 300:
                    break
                time.sleep(0.2)
            else:
                raise RuntimeError("next start did not become ready within 45 seconds")

            for route in sorted(app_page_routes() | {"/demos"}):
                legacy = {"/": "/index.html", "/demos": "/demos/index.html"}.get(route, route + ".html")
                status, final, _ = request(origin + legacy)
                _, canonical, _ = request(origin + route)
                if status != 200 or final != canonical or urlsplit(final).path.endswith(".html"):
                    raise RuntimeError(f"Legacy redirect failed: {legacy} -> {final}, expected {canonical}")

            local_urls = set()
            routes = public_routes()
            for route in routes:
                page_url = urljoin(origin, route)
                html = check_response(page_url, origin, read_body=True)
                local_urls.update(rendered_local_urls(page_url, html, origin))

            for url in sorted(local_urls):
                check_response(url, origin)
            print(f"Built-site smoke passed: {len(routes)} routes and {len(local_urls)} rendered local URLs returned 2xx.")
        except Exception:
            log.seek(0)
            lines = log.read().decode(errors="replace").splitlines()
            if lines:
                print("next start log tail:", file=sys.stderr)
                print("\n".join(lines[-30:]), file=sys.stderr)
            raise
        finally:
            server.terminate()
            try:
                server.wait(timeout=10)
            except subprocess.TimeoutExpired:
                server.kill()
                server.wait(timeout=5)


if __name__ == "__main__":
    try:
        run()
    except Exception as error:
        print(f"Built-site smoke failed: {error}", file=sys.stderr)
        sys.exit(1)
