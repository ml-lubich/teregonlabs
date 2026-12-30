"use client";

import { StudioSequence } from "../studio-sequence";
import { useState } from "react";
import meshes from "./product-meshes.json";
import { MeshIcon } from "../mesh-icon";
import Link from "next/link";
import { offerings } from "@/components/service-offerings";
import styles from "./products-page.module.css";

const serviceDetails = [
  {
    name: "Teregon Aqua",
    id: "aqua",
    fit: "Water filtration and appliance teams",
    inputs: "Product manuals, service policies, support cases, field observations, and the decisions a water team needs to make.",
    outputs: "Configured troubleshooting and warranty workflows, service views, or watershed planning tools.",
    boundary: "Watershed work uses agreed datasets and boundaries; it is not a live sensor network unless one is built for the project.",
  },
  {
    name: "Teregon Oasis",
    id: "oasis",
    fit: "Customer support and product service teams",
    inputs: "Approved manuals and policies, product details, and the customer’s case or question.",
    outputs: "A grounded draft, relevant source references, and a clear route for cases that need a person.",
    boundary: "A person handles exceptions and approves service actions. The sources and escalation rules are set with the team.",
  },
  {
    name: "Teregon Aquifer",
    id: "aquifer",
    fit: "Teams working across many product documents and service records",
    inputs: "Versioned manuals, policies, product documents, and approved case history.",
    outputs: "Search or chat that returns relevant passages and links answers to their source material.",
    boundary: "The team owns source approval, updates, access rules, and review of answers that affect customers or operations.",
  },
  {
    name: "Teregon Zephyr",
    id: "zephyr",
    fit: "Operations with repeatable work spread across business tools",
    inputs: "CRM, support, or product records; the workflow rules; and the fields an action may change.",
    outputs: "An agent that gathers context, summarizes a case, and prepares a structured next step.",
    boundary: "Deterministic checks constrain writes. A designated person approves consequential actions.",
  },
  {
    name: "Teregon Equinox",
    id: "equinox",
    fit: "Planning teams deciding what demand or workload may look like next",
    inputs: "Historical CRM, product, and service data, plus the assumptions the team wants to test.",
    outputs: "Forecasts, scenario views, and decision tools with source data and assumptions visible.",
    boundary: "Forecasts support planning; a team reviews assumptions and owns the decision.",
  },
  {
    name: "Teregon Terra",
    id: "terra",
    fit: "Land and watershed planning teams",
    inputs: "Available field records, land cover, rainfall, stream observations, and nearby assets.",
    outputs: "A shared place-based view for exploring connected conditions and planning scenarios.",
    boundary: "The project team agrees the data and geographic boundaries. The view does not imply new monitoring or field verification.",
  },
];

export function ProductsPage() {
  const [active, setActive] = useState(0);
  const selected = offerings[active];
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="products-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>TEREGON LABS / SERVICES</p>
          <h1 id="products-title">Less chasing.<br /><em>More answers.</em></h1>
          <p className={styles.heroDescription}>Find the right part, check an order or plan the next delivery. We connect the records your team already uses. These are six services configured with your team, not standalone products.</p>
          <a className={styles.heroLink} href="#offerings">Explore all six services <span aria-hidden="true">↓</span></a>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.stage} key={selected.mark}>
            <MeshIcon label={selected.name} shape={meshes[selected.mark]} pitch={selected.mark === "aqua" ? -.1 : undefined} />
          </div>
          <div className={styles.controls}>
            <button aria-label="Previous service" onClick={() => setActive((active + offerings.length - 1) % offerings.length)}>←</button>
            <a aria-live="polite" href={`#${selected.mark}`}>
              <small>0{active + 1} / {selected.category}</small>
              {selected.name} ↘
            </a>
            <button aria-label="Next service" onClick={() => setActive((active + 1) % offerings.length)}>→</button>
          </div>
        </div>
      </section>

      <nav className={styles.index} aria-label="Service offerings" id="offerings">
        {offerings.map((offer, index) => (
          <a key={offer.name} href={`#${serviceDetails[index].id}`}><span>0{index + 1}</span>{offer.name.replace("Teregon ", "")}</a>
        ))}
      </nav>

      <section className={styles.services} aria-label="Configurable Teregon services">
        {offerings.map((offer, index) => {
          const detail = serviceDetails[index];
          return (
            <article className={styles.service} id={detail.id} key={offer.name} aria-labelledby={`${detail.id}-title`}>
              <div className={styles.serviceTop}>
                <p className={styles.eyebrow}>0{index + 1} / {offer.category}</p>
              </div>
              <div className={styles.serviceHeading}>
                <h2 id={`${detail.id}-title`}>{offer.name}</h2>
                <p>{offer.summary}</p>
                <MeshIcon label={offer.name} shape={meshes[offer.mark]} pitch={offer.mark === "aqua" ? .02 : undefined} />
                <span className={styles.hint}>Drag to rotate</span>
              </div>
              <div className={styles.serviceBody}>
                <p className={styles.description}>{offer.detail}</p>
                <p className={styles.fit}><span>GOOD FIT</span>{detail.fit}</p>
                <div className={styles.specs}>
                  <section><h3>Typical inputs</h3><p>{detail.inputs}</p></section>
                  <section><h3>Possible deliverables</h3><p>{detail.outputs}</p></section>
                  <section><h3>Human review and ownership</h3><p>{detail.boundary}</p></section>
                </div>
              </div>
              <div className={styles.serviceFoot}><span>CONFIGURED WITH YOUR TEAM</span><Link href="/#contact">Discuss this service <span aria-hidden="true">↗</span></Link></div>
            </article>
          );
        })}
      </section>

      <StudioSequence story="orders" />

      <section className={styles.waterPractice} aria-labelledby="aqua-practice-title">
        <div><p className={styles.eyebrow}>FOCUSED PRACTICE / WATER</p><h2 id="aqua-practice-title">Aqua brings the work<br />closer to water.</h2></div>
        <div><p>Teregon Aqua applies these services to water filtration and appliances, support operations, and watershed planning. Teregon Labs also builds custom AI and software for other industries.</p><Link href="/water">Explore Teregon Aqua <span aria-hidden="true">↗</span></Link></div>
      </section>
    </div>
  );
}
