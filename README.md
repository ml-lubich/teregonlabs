# Teregon Labs

A responsive site for Teregon Labs, a broad applied AI and custom software consultancy building custom AI solutions for business workflows and complex operations. Teregon Aqua is the focused water practice for product support, service operations, and watershed planning. The site uses the Next.js App Router, React, Tailwind CSS, and a Vercel Node route for the site guide.

## Pages and discovery

The canonical positioning, visual, responsive, and motion requirements are in [`docs/DESIGN.md`](docs/DESIGN.md).

- `/` — studio overview, selected systems, and case studies
- `/products` — six configurable services
- `/demos` — interactive support examples
- `/pitch-deck` — on-page studio presentation with downloadable PDF
- `/eria` — live ERIA Events website build case study
- `/support-automation` and `/support-knowledge` — selected prior team experience, presented under generic system names
- `/support-automation-deck` and `/support-knowledge-deck` — visual case-study presentations with downloadable PDFs
- `/water` — Teregon Aqua services for filtration/appliance support, service operations, and watershed systems
- `/work` — applied AI, data and decision systems, software engineering, and water systems
- `/approach` — the observation-to-action process
- `/about` — parent studio, practices, working principles, and team

- `/sitemap.xml` — public page index for search engines
- `/robots.txt` — crawler access and sitemap location
- `/llms.txt` and `/llms-full.txt` — concise and detailed site context for language models

Teregon Labs is a broad applied AI and custom software consultancy. Teregon Aqua is its focused water practice for filtration and appliance support, service operations, and watershed systems. Five configurable services organize its product and workflow work: Teregon Oasis for water and product support automation; Teregon Aquifer for grounded search across manuals, policies, and case history; Teregon Zephyr for workflow agents; Teregon Equinox for forecasting and planning; and Teregon Terra for land and watershed systems. These are services configured around each team, not standalone off-the-shelf products. Selected work includes live website builds for ERIA Events and W3 Sourcing, plus generic support automation and connected-knowledge case studies from prior team experience. The support automation case describes a retrieval-grounded assistant for a major water filtration manufacturer, credited with approximately $2 million in annual support savings and selected over a competing AI pilot; this is prior team experience, not a Teregon client result. The water photography and watershed studies are illustrative, not live monitoring or deployed Teregon products. The About page introduces the team and links to each member’s public website. The studio deck is available on-page and as a downloadable PDF. Contact links open a mail draft without storing submissions. The Guide sends prompts to OpenRouter and does not store chat history. Desktop pointer motion is disabled on touch-first devices and reduced for visitors who request it.

## Teregon Guide

The bottom-right Guide answers only questions about Teregon Labs, published work, Teregon Aqua, and starting a project. It sends the visitor's question and recent conversation context to OpenRouter using three configured free routes, in order: `google/gemma-4-31b-it:free`, `nvidia/nemotron-3.5-super-vl:free`, and `meta/muse-ember-1.1:free`. If those are rate-limited or return an empty stream, the handler also tries OpenRouter's free-only `openrouter/free` router. Teregon does not store chat history or log prompts. OpenRouter processes the request; review its [privacy policy](https://openrouter.ai/privacy) for provider-side handling. The site makes no promise about provider retention.

The endpoint is `/api/guide`, handled by the Next.js Pages API route at `pages/api/guide.js`. Configure `OPENROUTER_API_KEY`, an independent `GUIDE_RATE_SECRET` (at least 32 characters), and the ordered `OPENROUTER_FREE_MODELS` value in the Vercel server environment. The required model value is:

```dotenv
OPENROUTER_FREE_MODELS=google/gemma-4-31b-it:free,nvidia/nemotron-3.5-super-vl:free,meta/muse-ember-1.1:free
```

Keep the API key and rate secret out of source control and browser code; keep the model list server-side as well. Requests fail closed when configuration is missing or invalid. The handler advances to the next free model when OpenRouter returns HTTP 429 before streaming starts or a completed stream contains no answer text. It does not retry app-side rate limits, other provider statuses, network errors, or an established stream. There is no paid fallback. The application applies per-visitor, per-IP, burst, concurrency, and 25-request daily limits in process memory. For per-IP limits it prefers Vercel's `x-real-ip`; if unavailable, it uses the left-most valid address in `x-forwarded-for`, assuming the hosting edge appends trusted proxy addresses. IP values are HMAC-hashed before they enter limiter state. These limits are best-effort across serverless instances and restarts; OpenRouter may apply its own shared free-tier limits. If all four routes return 429, the Guide returns a sanitized retryable response.

## Verify

Run the production build with `bun run build`. Run the full local CI suite with `bun run ci`; this runs Guide API/client/widget tests, site contract checks, the scroll-stack viewport check, TypeScript validation, and the Next.js production build. Run `bun test --coverage tests/service-offerings.test.js` to verify the service-rendering module meets its 90% line-coverage target. Tests use provider stubs and need no secrets.

Vercel environment and Guide deployment requirements are documented in [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

## Deploy

The repository is connected to the `teregonlabs-site` Vercel project on `main`. `vercel.json` pins the deployment framework to Next.js so Vercel serves the generated application routes; static media is served from `public/`. After configuring the three server environment variables above, deploy to the production Vercel project and check both the home page and `/api/guide` from a browser. Without valid Guide configuration, the site remains available and the Guide responds with a generic unavailable state.
