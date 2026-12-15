import Image from "../loading-image";
import Link from "next/link";
import { Fragment } from "react";
import { ProjectTimeline } from "../project-timeline";

const system = [
  {
    id: "bp-source",
    step: "01",
    label: "KNOWLEDGE",
    title: "Git-backed wiki",
    copy: "Support material stays editable with a reviewable version history.",
    tech: "MAINTAINED CONTENT",
    icon: "bp-icon-wiki",
    bars: 3,
  },
  {
    id: "bp-retrieval",
    step: "02",
    label: "RETRIEVAL",
    title: "FAISS index",
    copy: "Relevant passages are retrieved from the knowledge corpus for a question.",
    tech: "SOURCE CONTEXT",
    icon: "bp-icon-index",
    bars: 4,
  },
  {
    id: "bp-response",
    step: "03",
    label: "RESPONSE",
    title: "LLM chat layer",
    copy: "A provider-agnostic layer can use local or cloud models with retrieved context.",
    tech: "LOCAL OR CLOUD",
    icon: "bp-icon-chat",
    bars: 2,
  },
];

export function BriopediaPage() {
  return (
    <div className="briopedia-page">
      <section className="bp-hero">
        <div className="bp-hero-copy">
          <Link className="bp-back" href="/#team-systems">← Back to team systems</Link>
          <p className="bp-kicker">PRIOR TEAM EXPERIENCE / SUPPORT KNOWLEDGE</p>
          <p className="bp-wordmark" aria-label="Teregon support knowledge system">teregon <span>knowledge systems</span></p>
          <h1>Support knowledge,<br /><em>connected to its source.</em></h1>
          <p className="bp-lede">A filter change sounds simple until two models have different instructions. Support specialists could ask a question, find the relevant guidance and check the source before replying.</p>
          <a className="bp-primary" href="#system">Follow the system <span aria-hidden="true">↓</span></a>
          <a className="ml-4 inline-flex min-h-12 items-center gap-3 text-sm underline underline-offset-4" href="/demos">Try the knowledge demo <span aria-hidden="true">↗</span></a>
        </div>
        <div className="bp-hero-art" aria-label="Original artwork representing connected support knowledge">
          <div className="bp-orbit bp-orbit-a" />
          <div className="bp-orbit bp-orbit-b" />
          <Image src="/assets/mesh/support-knowledge.webp" width={1448} height={1086} alt="Illustrative reference book connected to source documents" priority />
          <span className="bp-art-caption">ILLUSTRATIVE ARTWORK / NOT A SCREENSHOT</span>
        </div>
        <span className="bp-hero-index" aria-hidden="true">TEREGON / 02</span>
      </section>

      <section className="bp-intro bp-reveal" aria-labelledby="bp-context-title">
        <div><p className="bp-kicker">THE CONTEXT</p><h2 id="bp-context-title">Which instructions apply to this model?</h2></div>
        <div className="bp-intro-body">
          <p>A specialist might have to compare a manual with a revised troubleshooting note to answer one question. The prior team built a searchable wiki with a history of edits, so specialists could trace an answer back to the guidance behind it.</p>
          <p className="bp-attribution">The prior team reported approximately $200K in annual savings from this knowledge system. This was not a Teregon client engagement.</p>
        </div>
      </section>

      <section className="bp-path" aria-label="Support knowledge path">
        <div className="bp-path-head"><span>THE KNOWLEDGE PATH</span><span>ONE QUESTION / THREE CONNECTED LAYERS</span></div>
        <div className="bp-path-line" aria-hidden="true"><span /></div>
        <div className="bp-path-stops">
          <a href="#bp-source"><span>01</span><b>Maintain</b><small>Editable source</small></a>
          <a href="#bp-retrieval"><span>02</span><b>Retrieve</b><small>Relevant passages</small></a>
          <a href="#bp-response"><span>03</span><b>Respond</b><small>Context in view</small></a>
        </div>
      </section>

      <section className="bp-system" id="system" aria-labelledby="bp-system-title">
        <div className="bp-section-head bp-reveal">
          <p className="bp-kicker">01 / THE SYSTEM</p>
          <h2 id="bp-system-title">A maintained source.<br /><em>A grounded answer.</em></h2>
          <p>Each layer has a distinct job: keep knowledge editable, find relevant passages, then use those sources to inform a response.</p>
        </div>
        <div className="bp-flow" aria-label="Support knowledge system architecture">
          {system.map((item, index) => (
            <Fragment key={item.id}>
              <article className="bp-flow-card bp-reveal" id={item.id}>
                <span className="bp-step">{item.step}</span>
                <div className={`bp-flow-icon ${item.icon}`} aria-hidden="true">{Array.from({ length: item.bars }, (_, i) => <i key={i} />)}</div>
                <p className="bp-kicker">{item.label}</p>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <span className="bp-flow-tech">{item.tech}</span>
              </article>
              {index < system.length - 1 && <span className="bp-flow-link" aria-hidden="true"><i /></span>}
            </Fragment>
          ))}
        </div>
        <div className="bp-architecture-note bp-reveal">
          <span>IMPLEMENTATION</span>
          <p><b>Next.js</b> interface · <b>FastAPI</b> async backend · <b>FAISS</b> retrieval · <b>Docker Compose</b> deployment</p>
        </div>
      </section>

      <ProjectTimeline
        eyebrow="PRIOR TEAM EXPERIENCE / UNDATED STEPS"
        title="Keep knowledge maintained, then bring it into the answer."
        steps={[
          { title: "Maintain the source", detail: "Keep support guidance in a git-backed wiki with reviewable history." },
          { title: "Retrieve relevant passages", detail: "Index the knowledge corpus with FAISS and retrieve context for a question." },
          { title: "Generate with context", detail: "Pass retrieved material through a provider-agnostic local or cloud LLM layer." },
          { title: "Package the system", detail: "Connect the Next.js interface and FastAPI service in a Docker Compose deployment." },
        ]}
      />

      <section className="px-5 py-12 sm:px-8 md:py-16 lg:px-[8vw]" aria-labelledby="bp-company-context-title">
        <div className="mx-auto grid max-w-[1320px] gap-4 border-y border-[var(--line)] py-6 md:grid-cols-[.5fr_1fr] md:gap-10 md:py-8">
          <p className="bp-kicker">REPORTED IMPACT</p>
          <div><h2 id="bp-company-context-title" className="text-2xl font-medium tracking-[-.05em]">≈ $200K in annual savings</h2><p className="mt-3 max-w-[68ch] text-sm leading-7 text-[var(--muted)]">The prior team reported this estimate for the knowledge system. It reported approximately $2M in annual support savings for a separate <Link className="underline" href="/support-automation">support assistant</Link> selected over a competing AI pilot. The manufacturer’s approximately $2M ARR describes the business and is separate from both estimates.</p></div>
        </div>
      </section>

      <section className="bp-visual-story" aria-labelledby="bp-visual-title">
        <div className="bp-visual-copy bp-reveal">
          <p className="bp-kicker">02 / THE EXPERIENCE</p>
          <h2 id="bp-visual-title">From a question<br />to useful context.</h2>
          <p>The system connects support questions with maintained material. These interface sketches explain the workflow; they are illustrative diagrams, not captures of the signed-in application.</p>
          <div className="bp-visual-legend"><span><i />Illustrative workflow visual</span><span>Not live product UI</span></div>
        </div>
        <div className="bp-ui-stack">
          <figure className="bp-ui-card bp-ui-search bp-reveal">
            <figcaption><span>ILLUSTRATIVE WORKFLOW / 01</span><b>Find a source</b></figcaption>
            <div className="bp-ui-window">
              <div className="bp-ui-topline"><span className="bp-ui-dot" /><span>Knowledge library</span><span className="bp-ui-status">SEARCH CONCEPT</span></div>
              <div className="bp-ui-searchbox"><span aria-hidden="true">⌕</span>Search maintained support knowledge<span className="bp-ui-key">↵</span></div>
              <div className="bp-ui-result"><span className="bp-file-icon">DOC</span><div><b>Product guidance</b><small>Maintained support article · source passage</small></div><span className="bp-result-arrow">↗</span></div>
              <div className="bp-ui-result"><span className="bp-file-icon">WIKI</span><div><b>Service knowledge</b><small>Versioned wiki material · source passage</small></div><span className="bp-result-arrow">↗</span></div>
              <div className="bp-ui-footnote">Example labels only · no customer or product records shown</div>
            </div>
          </figure>
          <figure className="bp-ui-card bp-ui-answer bp-reveal">
            <figcaption><span>ILLUSTRATIVE WORKFLOW / 02</span><b>Answer with context</b></figcaption>
            <div className="bp-ui-window">
              <div className="bp-ui-topline"><span className="bp-ui-avatar">T</span><span>Support knowledge / chat concept</span><span className="bp-ui-status">ILLUSTRATIVE</span></div>
              <div className="bp-chat-question">Where is the current guidance for a filter-change question?</div>
              <div className="bp-chat-answer"><span className="bp-chat-mark">B</span><div><b>Here is the matching support material.</b><p>Check the model number against the filter-change article before sharing instructions. If the models differ, ask the customer to confirm the unit.</p><span className="bp-source-chip">SOURCE · KNOWLEDGE ARTICLE</span></div></div>
              <div className="bp-chat-compose"><span>Ask about support knowledge…</span><i aria-hidden="true">↑</i></div>
              <div className="bp-ui-footnote">Diagram illustrates the source-grounded interaction pattern</div>
            </div>
          </figure>
        </div>
      </section>

      <section className="bp-guardrails bp-reveal" aria-labelledby="bp-guardrails-title">
        <div><p className="bp-kicker">03 / WHY THE ARCHITECTURE MATTERS</p><h2 id="bp-guardrails-title">Knowledge can change.<br /><em>Its history stays visible.</em></h2></div>
        <div className="bp-guardrail-list">
          <article><span>01</span><div><h3>Maintain the source</h3><p>Support material lives in a wiki that can be edited and reviewed over time.</p></div></article>
          <article><span>02</span><div><h3>Retrieve before responding</h3><p>FAISS finds passages for the draft. A specialist can check the source and decide whether the answer fits the customer’s model.</p></div></article>
          <article><span>03</span><div><h3>Choose the model environment</h3><p>The provider-agnostic design supports local or cloud model options behind the backend.</p></div></article>
        </div>
      </section>

      <section className="bp-build bp-reveal" aria-labelledby="bp-build-title">
        <div className="bp-build-art">
          <Image src="/assets/mesh/support-knowledge.webp" width={1448} height={1086} loading="lazy" decoding="async" alt="Illustrative support knowledge book connected to maintained source documents" />
          <span>ILLUSTRATIVE KNOWLEDGE ARTWORK</span>
        </div>
        <div className="bp-build-copy">
          <p className="bp-kicker">04 / BUILD NOTES</p>
          <h2 id="bp-build-title">A practical stack for an internal tool.</h2>
          <p>The interface, API, searchable knowledge, and model connection are packaged as a Docker Compose deployment. The architecture keeps the library and answer workflow connected while leaving the model provider replaceable.</p>
          <div className="bp-tech-list"><span>Next.js</span><span>FastAPI</span><span>Git-backed wiki</span><span>FAISS</span><span>Local + cloud LLM</span><span>Docker Compose</span></div>
          <p className="bp-smallprint">The demo uses illustrative content. It does not connect to the prior team’s internal library.</p>
        </div>
      </section>

      <section className="bp-next">
        <p className="bp-kicker">TEREGON / APPLIED AI + SOFTWARE</p>
        <h2>Build systems that<br /><em>keep the source close.</em></h2>
        <p>We bring this experience into new conversations about grounded search, support workflows, and software built around real operations.</p>
        <div><Link className="bp-primary" href="/#contact">Talk through a workflow <span aria-hidden="true">↗</span></Link><Link className="bp-secondary" href="/#team-systems">Explore related team systems <span aria-hidden="true">↗</span></Link></div>
      </section>
    </div>
  );
}
