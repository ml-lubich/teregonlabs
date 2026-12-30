"use client";

import { StudioSequence } from "../studio-sequence";
import { useState } from "react";
import { MeshIcon } from "../mesh-icon";
import Link from "next/link";
import meshes from "./product-meshes.json";

const steps = [
  {
    stage: "01 / Find the delay",
    title: "Where did the morning go?",
    copy: "We sit with a rep and follow one claim. The receipt is in an email, the model number is in a photo, and the warranty is in a PDF. Your rep spends most of the time finding the right page.",
    product: "aquifer",
    caption: "Find the right policy",
  },
  {
    stage: "02 / Build a first version",
    title: "One ticket. All the evidence.",
    copy: "We build a tool that puts the receipt, model and warranty clause beside the customer’s message. If the photo is blurry, it flags the missing number and drafts a request for a clearer picture.",
    product: "oasis",
    caption: "Draft a reply",
  },
  {
    stage: "03 / Test it together",
    title: "Would you send that reply?",
    copy: "Your rep checks the clause, edits the draft and decides what to send. We try it on past claims first, then compare time spent and mistakes. If it misses an exception, we fix it before going live.",
    product: "equinox",
    caption: "Compare outcomes",
  },
] as const;

const workflows = [
  {
    name: "Warranty claims",
    stages: [
      ["Claim inbox", "A customer emails a receipt and a photo of the serial number."],
      ["Policy checker", "Match the model and purchase date to the warranty. Attach the relevant clause and flag missing proof."],
      ["Claims specialist", "Review the evidence, request missing details or approve the claim."],
    ],
    benefit: "Reviewers can check eligibility without searching multiple policy documents. Track handling time and reopened claims.",
  },
  {
    name: "Parts lookup",
    stages: [
      ["Service ticket", "A technician needs a replacement filter for a specific model revision."],
      ["Parts search", "Look up compatible parts in the approved catalog. Link each match to its manual page."],
      ["Parts coordinator", "Confirm the revision before ordering. Send ambiguous matches to engineering."],
    ],
    benefit: "Technicians get a documented part number before a site visit. Track lookup time and returns for incompatible parts.",
  },
  {
    name: "Field dispatch",
    stages: [
      ["Work order", "A service request includes a site address, equipment type and preferred visit window."],
      ["Scheduling tool", "Compare the job with technician skills, service areas and open calendar slots."],
      ["Dispatcher", "Resolve schedule conflicts and confirm the visit with the customer before booking."],
    ],
    benefit: "Dispatchers can compare qualified technicians in one place. Track scheduling time and visits that need reassignment.",
  },
];

function WorkflowExamples() {
  const [workflow, setWorkflow] = useState(workflows[0]);
  const [volume, setVolume] = useState(300);
  const [minutes, setMinutes] = useState(4);
  return (
    <section className="workflow-examples" aria-labelledby="workflow-title">
      <p className="approach-label">Interactive examples</p>
      <h2 id="workflow-title">Try a task from your day.</h2>
      <div className="workflow-picker" role="group" aria-label="Choose a workflow">
        {workflows.map(item => (
          <button key={item.name} aria-pressed={item === workflow} onClick={() => setWorkflow(item)}>{item.name}</button>
        ))}
      </div>
      <div aria-live="polite">
        <ol key={workflow.name} aria-label={workflow.name}>
          {workflow.stages.map(([title, detail], i) => (
            <li key={title}>
              <span className="approach-label">{["01 / Input", "02 / What we build", "03 / Human review"][i]}</span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
        <p className="workflow-benefit">{workflow.benefit}</p>
      </div>
      <details>
        <summary>How much time could your team save?</summary>
        <div className="workflow-estimate">
          <label>Cases per month <strong>{volume}</strong>
            <input type="range" min="0" max="2000" step="10" value={volume} onChange={e => setVolume(e.target.valueAsNumber)} />
          </label>
          <label>Minutes saved per case <strong>{minutes}</strong>
            <input type="range" min="0" max="30" value={minutes} onChange={e => setMinutes(e.target.valueAsNumber)} />
          </label>
          <output><strong>{Number((volume * minutes / 60).toFixed(1))}</strong> hours saved per month</output>
          <p>Illustrative estimate for {workflow.name.toLowerCase()}. Multiply monthly cases by minutes saved after review and corrections, then divide by 60. Adjust both assumptions using your own measurements.</p>
        </div>
      </details>
    </section>
  );
}

export function ApproachPage() {
  return (
    <div className="w-full">
      <section className="page-hero approach-hero">
        <div className="approach-intro">
          <p className="eyebrow">HOW WE WORK / A WARRANTY EXAMPLE</p>
          <h1>Picture this.<br /><em>Your team is stuck.</em></h1>
          <p>It’s Monday morning. Three people have opened the same email. The customer is still waiting for an answer.</p>
          <a href="#approach-process-title">Follow the claim <span aria-hidden="true">↓</span></a>
        </div>
        <div className="approach-example">
          <MeshIcon shape={meshes.aqua} pitch={.02} label="water droplet" />
          <div>
            <p className="approach-label">Inbox / 9:04 AM</p>
            <blockquote>“My filter is leaking. Is it still under warranty?”</blockquote>
          </div>
        </div>
      </section>

      <section className="process section-pad" aria-labelledby="approach-process-title">
        <div className="section-head">
          <div><p className="eyebrow">ONE CLAIM / THREE STEPS</p><h2 id="approach-process-title">Here’s how we’d help.</h2></div>
        </div>
        <div className="process-list">
          {steps.map((step) => (
            <article key={step.product}>
              <span className="process-no">{step.stage}</span>
              <div><h3>{step.title}</h3><p>{step.copy}</p></div>
              <figure>
                <MeshIcon shape={meshes[step.product]} label={step.title} />
                <figcaption><Link href={`/products#${step.product}`}>{step.caption} <span aria-hidden="true">↗</span></Link></figcaption>
              </figure>
            </article>
          ))}
        </div>
      </section>

      <StudioSequence story="warranty" />

      <WorkflowExamples />

      <section className="page-callout">
        <p className="eyebrow">YOUR TURN</p>
        <h2>Where does your<br />team get stuck?</h2>
        <Link className="button button-light" href="/#contact">Talk with Teregon <span>↗</span></Link>
      </section>
    </div>
  );
}
