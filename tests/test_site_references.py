"""Deterministic checks for local site routes and static assets."""

from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
REFERENCE_RE = re.compile(r'''["'](/[^"'?#\s]*)''')
SOURCE_SUFFIXES = {".css", ".html", ".js", ".ts", ".tsx"}
IGNORED_PREFIXES = ("/_next/",)


def site_routes(include_api=True):
    routes = {"/", "/demos"}
    app = ROOT / "app"
    for page in app.rglob("page.tsx"):
        relative = page.parent.relative_to(app).as_posix()
        if "[" not in relative:
            routes.add("/" if relative == "." else "/" + relative.rstrip("/"))
    if include_api:
        for endpoint in app.rglob("route.ts"):
            relative = endpoint.parent.relative_to(app).as_posix()
            if "[" not in relative:
                routes.add("/" + relative.rstrip("/"))
        for endpoint in (ROOT / "pages/api").rglob("*.js"):
            relative = endpoint.relative_to(ROOT / "pages").with_suffix("").as_posix()
            if "[" not in relative:
                routes.add("/" + relative)
    return routes


def site_references():
    roots = (ROOT / "app", ROOT / "components", ROOT / "public")
    for base in roots:
        for path in base.rglob("*"):
            if path.is_file() and path.suffix.lower() in SOURCE_SUFFIXES:
                for match in REFERENCE_RE.finditer(path.read_text(errors="ignore")):
                    yield path, match.group(1)


class SiteReferencesTest(unittest.TestCase):
    def test_clean_page_urls(self):
        for source, reference in site_references():
            self.assertFalse(reference.endswith(".html"), f"{source}: {reference}")
        for path in ("public/sitemap.xml", "public/llms.txt", "public/llms-full.txt", "lib/guide/context.js"):
            self.assertNotIn(".html", (ROOT / path).read_text(), path)
        self.assertIn('rel="canonical" href="https://teregonlabs.com/demos"', (ROOT / "public/demos/index.html").read_text())

    def test_local_route_and_asset_references_resolve(self):
        routes = site_routes()
        missing = []
        for source, reference in site_references():
            if reference == "/" or reference.startswith(IGNORED_PREFIXES):
                continue
            target = ROOT / "public" / reference.lstrip("/")
            if target.is_file() or (reference.endswith("/") and target.is_dir()) or reference in routes:
                continue
            if Path(reference).suffix:
                missing.append(f"{source.relative_to(ROOT)} -> missing public asset {reference}")
            elif reference not in routes:
                missing.append(f"{source.relative_to(ROOT)} -> missing app route {reference}")
        self.assertEqual([], missing, "Broken local site references:\n" + "\n".join(missing))

    def test_app_page_routes_are_present_in_sitemap(self):
        sitemap = (ROOT / "public/sitemap.xml").read_text()
        missing = []
        for route in site_routes(include_api=False):
            if f"<loc>https://teregonlabs.com{route}</loc>" in sitemap:
                continue
            route_file = ROOT / "app" / route.strip("/") / "page.tsx"
            source = route_file.read_text() if route_file.is_file() else ""
            if "permanentRedirect(" in source:
                continue
            missing.append(route)
        missing.sort()
        self.assertEqual([], missing, "App routes missing from sitemap: " + ", ".join(missing))


if __name__ == "__main__":
    unittest.main()
