"use client";

import Link from "next/link";
import { useState } from "react";

const offers = [
  {
    id: "water-assistant",
    number: "01",
    label: "TEREGON OASIS / SUPPORT AUTOMATION",
    title: "Support for water products.",
    copy: "A customer or technician asks about installation, filter changes, appliance faults, or service policy. A support assistant searches approved manuals and product guidance, then drafts an answer linked to its source.",
    points: ["Search product and service knowledge", "Show source material and uncertainty", "Escalate when evidence is missing"],
    visual: ["Water pressure decreased after replacing the filter", "Product manual · filter troubleshooting", "Draft ready · technician review"],
  },
  {
    id: "water-knowledge",
    number: "02",
    label: "TEREGON AQUIFER / GROUNDED KNOWLEDGE",
    title: "Search manuals, policies, and case history.",
    copy: "Connect approved product documents and service records so teams can find relevant material and prepare answers with source context.",
    points: ["Versioned knowledge sources", "Retrieval across product and service content", "Answers grounded in retrieved sources"],
    visual: ["Product manuals · 128 sources", "Service policies · 42 sources", "Case notes · 1,204 records"],
  },
  {
    id: "water-triage",
    number: "03",
    label: "SERVICE + CASE TRIAGE",
    title: "Prepare a service case for review.",
    copy: "Combine the customer’s description with product records and approved service evidence. Classify the issue and draft a next step; deterministic rules and a person review any consequential update.",
    points: ["Issue classification and evidence retrieval", "Parts, warranty, and policy checks when configured", "Human approval before record changes"],
    visual: ["Issue class · low flow", "Policy check · matched", "Record update · pending approval"],
  },
  {
    id: "water-signals",
    number: "04",
    label: "SUPPORT ANALYTICS",
    title: "Group repeat questions and issues.",
    copy: "Bring support cases, service notes, and product feedback into a shared view. Compare recurring questions against the source records.",
    points: ["Recurring issue and contact themes", "Trace paths from pattern to source case", "Agree a baseline before measuring impact"],
    visual: ["Filter changes · rising", "Low flow · 24 cases", "View source cases ↗"],
  },
  {
    id: "watershed-context",
    number: "05",
    label: "TEREGON TERRA / WATERSHED SYSTEMS",
    title: "Combine watershed observations.",
    copy: "For planning work, bring available rainfall, stream observations, land cover, and community assets into shared watershed context. Use the data and boundaries agreed with the project team; this is not a live sensor network.",
    points: ["Watershed and river context views", "Existing observations in one place", "Scenario exploration for human-led planning"],
    visual: ["Rainfall observations · connected", "River reach · 12 stations", "Planning view · illustrative"],
  },
];

export function WaterPage() {
  const [scenario, setScenario] = useState("flow");
  const [reviewed, setReviewed] = useState(false);
  const scenarios = {
    flow: { issue: "Water pressure decreased after replacing the filter.", source: "Filter installation and troubleshooting", policy: "Inspection and escalation criteria", draft: "Confirm the appliance model and filter compatibility before recommending a troubleshooting procedure." },
    leak: { issue: "Water is collecting beneath the dispenser.", source: "Leak inspection and connection checks", policy: "Electrical safety and service escalation", draft: "Ask the customer to unplug the unit if water is near electrical parts, then confirm the leak location before service." },
    filter: { issue: "The filter light stayed on after replacement.", source: "Model-specific filter reset steps", policy: "Approved replacement filter list", draft: "Confirm the model and filter part number, then follow the documented reset sequence for that unit." },
  } as const;
  const active = scenarios[scenario as keyof typeof scenarios];
  return (
    <div className="w-full">
      <section className="aqua-hero">
        <div className="aqua-hero-top"><Link href="/water.html" aria-label="Teregon Aqua home">teregon <b>aqua.</b></Link><span>BY TEREGON LABS</span></div>
        <div className="aqua-hero-photo"><span>WATER / LAND / OPERATIONS</span></div>
        <div className="aqua-hero-copy"><p className="eyebrow">APPLIED INTELLIGENCE FOR WATER</p><h1>Better knowledge.<br /><em>Better water systems.</em></h1><p>Intelligent support, connected product knowledge, and operational insight for the water industry.</p></div>
      </section>

      <section className="aqua-capabilities section-pad" aria-labelledby="aqua-cap-title">
        <p className="eyebrow">CONNECTED CAPABILITIES</p><h2 id="aqua-cap-title">One ecosystem. Three capabilities.</h2>
        <div className="aqua-cap-grid">
          <a href="#water-assistant"><span className="aqua-cap-mark">01 / SUPPORT AUTOMATION</span><div className="aqua-preview aqua-preview-chat"><span>CASE / 001</span><b>Low water flow</b><i>Manual matched</i><i>Draft ready for review</i></div><h3>Oasis</h3><p>Support automation</p></a>
          <a href="#water-knowledge"><span className="aqua-cap-mark">02 / CONNECTED KNOWLEDGE</span><div className="aqua-preview aqua-preview-library"><span>KNOWLEDGE INDEX</span><b>Product manuals <i>128</i></b><b>Service policies <i>42</i></b><b>Case notes <i>1,204</i></b></div><h3>Aquifer</h3><p>Connected knowledge</p></a>
          <a href="#water-triage"><span className="aqua-cap-mark">03 / CASE INTELLIGENCE</span><div className="aqua-preview aqua-preview-flow"><i>Customer case</i><b>Evidence review</b><i>Technician</i><span>Human approval</span></div><h3>Service intelligence</h3><p>Case triage and insights</p></a>
        </div>
      </section>

      <section className="service-list section-pad water-offerings" aria-label="Configurable water services">
        <div className="section-head">
          <div><p className="eyebrow">CONFIGURABLE SERVICES</p><h2>Systems for water teams.</h2></div>
          <p className="cases-intro">These are services configured around a team’s data and workflow, not deployed Teregon products or claims of measured impact.</p>
        </div>
        {offers.map((offer) => (
          <article id={offer.id} key={offer.id}>
            <span className="service-number">{offer.number}</span>
            <div><p className="eyebrow">{offer.label}</p><h3>{offer.title}</h3><p>{offer.copy}</p><ul>{offer.points.map((point) => <li key={point}>{point}</li>)}</ul></div>
          <div className={`service-art aqua-art aqua-art-${offer.id}`} aria-label={`Illustrative ${offer.label.toLowerCase()} interface`}>
            <div className="aqua-art-window"><header><i /><i /><i /><span>{offer.label}</span></header>{offer.visual.map((item, index) => <div className={index === 2 ? "aqua-art-row aqua-art-row-highlight" : "aqua-art-row"} key={item}><b>{String(index + 1).padStart(2, "0")}</b><span>{item}</span><i aria-hidden="true">{index === 2 ? "✓" : "↗"}</i></div>)}</div>
            <span>{offer.number} / ILLUSTRATIVE WORKSPACE</span>
          </div>
          </article>
        ))}
      </section>

      <section className="aqua-workspace-wrap" aria-labelledby="aqua-demo-title">
        <div className="aqua-workspace-head"><p className="eyebrow">ILLUSTRATIVE SUPPORT WORKSPACE</p><h2 id="aqua-demo-title">From a customer question<br />to a reviewed next step.</h2><p>A concept showing how approved product guidance can support a service decision.</p></div>
        <div className="aqua-workspace">
          <header><div><span className="aqua-live-dot" /> Teregon Aqua <small>ILLUSTRATIVE WORKSPACE</small></div><span>CASE / 001</span></header>
          <div className="aqua-scenario-tabs" aria-label="Choose a sample support case">{([["flow", "Low water flow"], ["leak", "Possible leak"], ["filter", "Filter reset"]] as const).map(([id, label]) => <button key={id} className={scenario === id ? "selected" : ""} onClick={() => setScenario(id)}>{label}</button>)}</div>
          <div className="aqua-case"><span>CUSTOMER CASE</span><p>{active.issue}</p></div>
          <div className="aqua-retrieval"><p className="eyebrow">RETRIEVED KNOWLEDGE</p><div><span className="aqua-doc-icon">▤</span><p><b>Product installation manual</b><small>{active.source}</small></p><i>✓</i></div><div><span className="aqua-doc-icon">▤</span><p><b>Service policy</b><small>{active.policy}</small></p><i>✓</i></div></div>
          <div className="aqua-proposal"><span>PROPOSED RESPONSE</span><p>{active.draft}</p><footer><b aria-hidden="true">{reviewed ? "✓" : "◉"}</b><span aria-live="polite">{reviewed ? "Reviewed · no case update sent" : "Awaiting technician review"}</span><button onClick={() => setReviewed((value) => !value)}>{reviewed ? "Undo review" : "Mark reviewed ↗"}</button></footer></div>
          <div className="aqua-workspace-note">Sample content for demonstration. Sources, checks, and approval steps are configured for each team.</div>
        </div>
      </section>

      <section className="brand-architecture section-pad">
        <div className="section-head"><div><p className="eyebrow">PART OF TEREGON LABS</p><h2>Water is one practice<br />in a broader studio.</h2></div></div>
        <div className="brand-architecture-grid">
          <article><span>PARENT STUDIO</span><h3>Teregon</h3><p>The parent studio behind Teregon Labs and Teregon Aqua.</p><Link href="/about.html">About Teregon ↗</Link></article>
          <article><span>APPLIED AI + SOFTWARE</span><h3>Teregon Labs</h3><p>Custom AI and software for customer workflows and complex operations.</p><Link href="/work.html">Explore Teregon Labs ↗</Link></article>
          <article><span>WATER PRACTICE</span><h3>Teregon Aqua</h3><p>AI and software for water-product support, service, and watershed planning.</p><Link href="/water.html">You are here ↗</Link></article>
        </div>
      </section>

      <section id="contact" className="page-callout water-contact">
        <p className="eyebrow">TEREGON AQUA / START WITH THE WORK</p>
        <h2>What does your<br />water workflow need?</h2>
        <p>Tell us about a product manual, service path, or watershed decision your team needs to improve.</p>
        <Link className="button button-light" href="/#contact">Talk with Teregon <span>↗</span></Link>
      </section>
    </div>
  );
}
