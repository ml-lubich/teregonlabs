# Testing

Run the repository gate before deployment:

```sh
bun run ci
```

The Python source-contract checks run as part of `bun run test:ci`. `tests/test_site_references.py` resolves every literal root-relative reference in the app, shared components, and public HTML/CSS/JS against either a Next route or a file in `public/`. It also checks that each non-API App Router page is listed in the sitemap.

After the production build, `scripts/smoke_built_site.py` starts `next start` on an available loopback port, requests every App Router page and sitemap URL, then parses their rendered HTML and requests each same-origin `href`, `src`, `poster`, and `srcset` URL. Every response must be 2xx. This check uses Python's standard library and loopback only; it does not contact production or add external dependencies. Both checks run automatically through `bun run ci` before deployment.

When adding a route, make sure its `app/**/page.tsx` route is added to `public/sitemap.xml`. When adding a static asset, place it under `public/` and reference it by its public URL path. Run `bun run ci` before publishing.

Use Python 3.11 or newer for the smoke check so urllib follows permanent HTTP 308 redirects from legacy case studies. Asset checks use the public support names for the artwork.

Check extensionless URLs in navigation, Guide context and crawler documents. Smoke-test legacy HTML redirects and the demo rewrite against the production build.
