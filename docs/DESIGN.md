# Teregon site design contract

## Positioning

Teregon Labs is a general applied AI and custom software consultancy. Teregon Aqua is its focused water practice. Oasis, Aquifer, Zephyr, Equinox, and Terra are named services configured with each team, not standalone software products. Public copy must say what a system does, what data it uses, and where human review or operational ownership sits. Do not invent client deployments, measured outcomes, testimonials, or product capabilities.

## Visual direction

- The homepage proof row may include a logo strip explicitly labelled “Prior team experience” or “The experience behind Teregon Labs.” State that these marks represent prior experience/collaborations and that Teregon live client work appears separately; never present this row as Teregon’s client roster.

Use confident editorial hierarchy, strong project proof, composed photography or original rendered artwork, clear section transitions, and restrained motion. Public design references may inform general interaction patterns and pacing; Teregon keeps its own name, palette, writing, assets, and compositions. The visual system uses black and charcoal surfaces, white typography and leaf-green accents. Clear glass surfaces use directional highlights and thin inset rims. The header recedes on downward scroll and returns on upward scroll or focus. Staggered headline lines settle into place with motion enabled only. Avoid generic AI slogans, repeated “signal” metaphors, empty gradient placeholders, and excessive blank space. Do not use SVG diagrams; use HTML/CSS interface previews or actual raster project assets.

- Use the branded 1200×630 social preview for homepage sharing: concise Teregon identity, applied AI/custom software positioning, and original vector linework. Avoid generated-looking landscape collages and text that duplicates the platform's link title.
- Homepage capability cards use distinct local raster artwork, cropped edge to edge and paired with clear descriptions. The hero workflow stays a readable HTML/CSS interface preview with concrete stages; do not draw the process as an SVG diagram. Reserve photography for real places or documented project visuals.

## Page and content requirements

- The homepage identifies practical AI, automation, and custom software for small businesses in direct language, gives concrete examples, and distinguishes live client builds from prior team experience and illustrative concepts. Each service offering card is one keyboard-accessible link to its detailed service anchor; on phones the cards use a native horizontal snap row with a visible swipe cue.
- Service cards use one shared fine-grain field of green and blue particles across the full card rather than individual service illustrations. The field rests in a stable composition and drifts into a slow swirl on desktop hover or keyboard focus. Keep it low-contrast behind readable copy, static on touch, and still when reduced motion is requested. Shimmer can emphasize the service title; do not animate copy in a way that delays reading.
- The six service offerings explain their use cases and typical deliverables. Each card uses the same decorative CSS particle field, with restrained hover/reveal motion. The Products hero uses a compact two-column layout with a custom service map; service rows reveal gently on scroll, with clear anchor links and reduced-motion support.
- `/work` capability panels use actual local visual assets with descriptive alt text and an explicit illustrative label when artwork is conceptual. Never leave pale blank art panels.
- Do not reuse the same image between homepage capability cards and case-study cards; give each story its own visual asset.
- Scenario and service-flow sections use a deliberate desktop content grid, readable step copy, and a stacked mobile layout; their active Next stylesheet must own the styles.
- The homepage hero headline is fully visible at desktop widths from 1024px through ultrawide and at mobile widths; no line is clipped by its container or the hero art. It may rotate among concise descriptions of Teregon's work with a restrained opacity/translate transition, a stable reserved height, a clear static accessible label, and a static first phrase when reduced motion is requested. Pointer parallax runs only on desktop fine pointers with motion enabled.
- Navigation remains compact, keyboard accessible, and touch friendly. Content order and legibility take priority over decorative composition on small screens.
- Navigation links show a clear active state and a short underline/arrow response on hover and keyboard focus. Keep the shared header visually anchored during route changes; animate route content with a brief opacity and small vertical shift, and disable motion for reduced-motion preferences. Mobile navigation must remain touch-sized and close after choosing a destination.
- On the homepage, use a full-bleed hero, put navigation over the image, and keep a forest-green canvas behind it so no paper-white gutters frame the header. Keep the mobile menu simple and its links touch-sized. Other pages retain their own surface colors and navigation treatment.
- Give the homepage hero a compact proof row on desktop and a horizontal, touch-scrollable proof row on mobile. Keep every card within the viewport, use concise labels and verified project names, and keep live client builds distinct from prior team product work; do not use unsupported performance metrics.
- Small labels and footer text on pale backgrounds must retain readable text contrast.
- Use motion on opacity and transforms, preserve reduced-motion preferences, and avoid layout shifts. No new animation dependency without measured need.

## Verification

Use the existing `bun run ci` gate. Add regression tests for service copy, actual work-panel images, hero wrapping/cadence, and responsive/reduced-motion contracts. Measure service-rendering line coverage with `bun test --coverage tests/service-offerings.test.js`; require at least 90% and report the measured percentage.

## Products and project stories

- `/products` lists Teregon Aqua, Oasis, Aquifer, Zephyr, Equinox, and Terra. Describe each as a configurable service, with its intended use, likely inputs, deliverables, and human review or operating boundary. State that these are not standalone off-the-shelf products.
- Link Products from the shared desktop and mobile navigation. The disclosure must work with keyboard and touch, expose its state accessibly, preserve visible focus, and fit narrow viewports without clipping.
- ERIA and W3 Sourcing project stories may use ordered timeline steps to explain the verified sequence from need through implementation and use. Do not invent dates; label undated sequences as steps or phases.
- Keep live client website work distinct from prior-team systems. Describe prior systems by their capability, not by their former product or employer brand names.
- Do not invent or misattribute client results. Prior team experience includes user-reported context of approximately $2M ARR for a major water filtration manufacturer, approximately $2M in annual support savings from a retrieval-grounded assistant selected over a competing AI pilot, and approximately $200K and $188K in annual savings from other prior-team systems. Label these as prior team reports, never as Teregon client outcomes; the ARR figure is company context, not a product result.
- Timelines must remain readable without animation, avoid horizontal overflow, and stack naturally on mobile. Reveals may use opacity and transform only; honor `prefers-reduced-motion` with an immediate static presentation and keep mobile motion low-compute.
- Add focused regression tests for the Products route and metadata, all six offering descriptions, navigation accessibility, project-story timeline coverage, and revenue-attribution wording. Keep `bun run ci` as the repository verification gate.

## Case-study presentations and ERIA

- Support automation and support knowledge each have a dedicated, Teregon-styled presentation route with an editable HTML source and a downloadable PDF generated from that source. Keep the presentations useful on screen and cleanly paginated in print.
- Use a clear story arc: operating context, workflow, architecture and controls, known limits, and what the experience informs at Teregon. Use verified implementation details; avoid unsupported customer, performance, or financial outcomes.
- Label these systems as prior team experience, not Teregon client work. Present ARR as company context only; attribute the reported annual support savings to the prior assistant and keep the separate ~$200K and ~$188K savings labeled as prior-team reports.
- Keep prior-system visuals as original illustrations or public, authorized captures. Never expose authenticated product UI, private portal URLs, customer records, or internal-only screenshots.
- ERIA is a live client website case study linked to its public production site. Public screenshots may illustrate the venue and event experience. Describe content management, private workflows, or automation only when supported by project records; do not publish portal URLs or private screens.
- Keep ERIA and W3 Sourcing clearly distinct from prior-team systems. Company-level financial context must remain explicitly sourced and must not imply project causation or return.
- Flock Safety may inform general hierarchy, clarity, and interaction pacing. Teregon must keep its own compositions, wording, assets, and visual identity.
- Case-study motion should support the story rather than delay reading. PDFs must remain understandable without animation, and print styles must honor reduced-motion and accessibility requirements.

## Guide model fallback

- Configure exactly three approved OpenRouter free model IDs in the server-only `OPENROUTER_FREE_MODELS` environment variable, in failover order. After those routes, use OpenRouter's `openrouter/free` router as a fourth free-only fallback. Do not add a paid fallback or expose routing configuration to browser code.
- Retry the next model when OpenRouter returns HTTP 429 or a completed stream has no answer text. Never retry on the app's own visitor/IP limiter 429, other provider errors, or after answer text has begun streaming.
- Preserve the existing visitor/IP/burst/concurrency/daily limiter, safe public error shape, and retry-after handling across a fallback chain. One visitor request consumes one app-side reservation.
- Add regression cases for multi-route 429→success, all-four-route 429 exhaustion, empty-stream fallback, no retry for non-429 provider errors, no provider call for app-side 429, and env/model validation. Document preview and production configuration in `docs/DEPLOYMENT.md` without storing secret values.

## Aqua experience and Guide interaction

- `/water` keeps the Teregon forest palette while using a distinct water-practice hero, a three-capability overview, and a realistic illustrative support workspace. The workspace lets visitors switch among example cases and see retrieved sources, a proposed response, and its human-review state.
- Capability cards show small interface previews for support automation, connected knowledge, and case review; the illustrative review control changes state locally and never submits a case update.
- Label the support workspace as illustrative. Do not imply that its sample cases are deployed or attribute customer outcomes without project evidence.
- The Guide opens with a useful welcome state and short suggested questions, keeps the input available after errors, and offers a direct retry. Keep its starter prompts within Teregon's current public scope.

The homepage pairs the Highlands photograph and a transparent animated wire mesh with three illustrated proof links. The example below shows how a support question progresses from source lookup to human review. The mesh is decorative and represents no measured data.

The prior experience marquee pauses on hover or by button. Wireframe icons rotate as cards enter view and respond to hover. Reduced motion shows static icons and a wrapped logo list.

The Approach page illustrates discovery, implementation, and review with scroll-driven panels and rotating examples. Shared mesh icons and gradient lighting connect the homepage and Approach. Keep the photo visible and motion optional.

Shared navigation uses a forest header, a lime contact button and consistent side margins. The homepage keeps the natural landscape visible above a row of project links. Work pairs each capability with a concrete example. About leads with the team, Aqua with water photography and Products with a service map.

Public case-study images use support-triage, support-knowledge and support-operations filenames across pages, demos and decks.

The homepage warranty example pairs draggable wireframes that change with each step with a local, interactive review. Changing the purchase age changes the suggested response. Sample terms are illustrative. No customer data or replies leave the page. The landscape and wire mesh move at separate rates on scroll. Reduced motion keeps the artwork still.

Each Products summary has a distinct Blender wireframe below it. Regenerate the geometry with `blender -b --factory-startup --python-exit-code 1 -P scripts/product_meshes.py`. The shared canvas renderer rotates visible meshes on scroll and holds a still pose for reduced motion. Approach and the homepage support example use layered gradients and high-contrast type. Both purchase dates and the active step must be visually distinct.

Use clean Next routes in navigation and crawler files. Preserve old HTML bookmarks with redirects. The homepage capability, client and prior-team sections use dark layered surfaces. Large wireframes support dragging, tapping, arrow keys and Home to reset. Keep vertical touch scrolling and reduced motion. Small artwork inside links stays decorative.

Public page URLs use extensionless paths, including /demos. Legacy HTML bookmarks redirect permanently to their clean paths.

The Products hero previews one service at a time with direct links to its details. Hover accelerates the mesh, and a flick coasts to rest. The homepage pond uses an interactive WebGL surface with a still image fallback. The order flow shows stock checks, exceptions, filter orders and part lookup using examples. Approach follows a warranty claim and offers an illustrative time estimate. The Guide shows typing dots until the first streamed text arrives. Loading placeholders and navigation fades respect reduced motion.

Keep navigation interactive while a page streams. Show a lightweight skeleton only for pending routes, with no forced delay. Portraits and other page images use a shimmer behind the image until loading succeeds or fails. Honor reduced motion with static placeholders and immediate page changes. Keep press feedback local to the control.

The shared skip link stays hidden without reserving space and appears only on keyboard focus.

Wireframes use depth shading. About pairs the founding team with a draggable trefoil and decorative practice models.
About centers its introduction over the portrait grid. The studio uses a dark forest landscape with drifting contour lines and floating models. Reduced motion freezes both.
A reversible scroll sequence on Home and About projects the three brand bars into data layers, a connected globe and a water drop. Stage controls jump directly to each shape. Reduced motion and short screens use a static, unpinned layout.
The manual demo compares the editable reply with the source on dark panels. A decision replaces the action buttons until the user reopens the draft or starts another case.
Order processing traces the selected route when the board enters view. Case selection restarts it without a replay control. The destination stays explicit without motion.
During assembly, keep all projected points inside the canvas and one complete centered caption readable at every scroll position.

Work, Approach, Products and Water illustrate source lookup, warranty review, order fulfillment and filter matching with four-step 3D examples. Scrolling assembles the model in either direction. Select a step directly or drag horizontally to inspect the object. Arrow keys rotate and Home restores its orientation. Preserve vertical touch scrolling and unpinned reduced-motion controls.
The homepage hero links to #walkthrough, where the same four 3D examples share a model selector and step controls.

## Theme and motion

Set --desaturation in public/theme.css to 0 for forest or 1 for monochrome (default), then rebuild. Both the app and standalone demo share this file. It owns the palette, font families and glass material. Monochrome also desaturates canvas and photographic content. Shared meshes use perspective, depth attenuation and moving highlights. Pointer tilt and the scroll-revealed footer wordmark respect reduced motion.
