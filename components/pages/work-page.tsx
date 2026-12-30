import { StudioSequence } from "../studio-sequence";
import { MeshIcon } from "../mesh-icon";
import styles from "./work-page.module.css";
import Link from "next/link";
import Image from "../loading-image";
import { ProjectTimeline } from "../project-timeline";

const capabilities = [
  {
    id: "ai",
    number: "01",
    label: "APPLIED AI",
    title: "Give your team answers they can check.",
    copy: "We build assistants that search approved documents, summarize cases, and show where each answer came from. Your team decides what to send.",
    points: ["Grounded knowledge search", "Support and operations automation", "Human review and evidence gates"],
    image: "/assets/mesh/ai-workflow.webp",
    alt: "Illustrative three-dimensional mesh showing source records feeding a reviewed AI workflow",
    visualLabel: "ILLUSTRATIVE / GROUNDED AI WORKFLOW",
  },
  {
    id: "data",
    number: "02",
    label: "DATA + DECISION SYSTEMS",
    title: "See which issues keep coming back.",
    copy: "We connect customer records, product models, and service tickets. A support lead can spot repeat visits, open the original cases, and decide where to investigate.",
    points: ["Data integration and modeling", "Forecasts from customer and product data", "Decision dashboards and tools"],
    image: "/assets/mesh/support-operations.webp",
    alt: "Illustrative three-dimensional mesh grouping customer events into recurring service patterns",
    visualLabel: "ILLUSTRATIVE / SERVICE DATA",
  },
  {
    id: "build",
    number: "03",
    label: "SOFTWARE ENGINEERING",
    title: "Build and ship custom software.",
    copy: "We build websites and internal tools around the way your team works, from the first inquiry to the handoff into your existing systems.",
    points: ["Product prototyping and delivery", "Integrations and internal tools", "Evaluation, observability, and iteration"],
    image: "/assets/project-w3sourcing.jpg",
    alt: "Screenshot of the live W3 Sourcing website built for a client",
    visualLabel: "LIVE CLIENT BUILD / W3 SOURCING",
  },
  {
    id: "nature",
    number: "04",
    label: "TEREGON AQUA / WATER SYSTEMS",
    title: "Apply software to water operations.",
    copy: "Teregon Aqua is our focused water practice. We configure tools for filtration and appliance businesses, service teams, and watershed planning using the records and observations available.",
    points: ["Product support and knowledge search", "Evidence-gated service triage", "Watershed context and planning views"],
    image: "/assets/water-droplet-pond.webp",
    alt: "Illustrative water droplet striking a forest pool and sending out ripples",
    visualLabel: "ILLUSTRATIVE / WATER SYSTEMS",
  },
];

export function WorkPage() {
  return (
    <div className="w-full">
      <section className={styles.intro}>
        <div>
          <p>TEREGON LABS / OUR WORK</p>
          <h1>Applied AI and<br /><em>custom software.</em></h1>
          <p>We build tools that help teams find answers in their manuals, spot recurring service issues, and manage customer requests.</p>
        </div>
        <figure className={styles.cover}>
          <Image src="/assets/mesh/software-architecture.webp" alt="" fill sizes="(max-width: 760px) 100vw, 42vw" loading="eager" />
          <figcaption>ILLUSTRATION / CONNECTED SYSTEMS</figcaption>
        </figure>
        <nav aria-label="Explore capabilities">
          {capabilities.map((item) => (
            <a key={item.id} href={`#${item.id}`}><span>{item.number}</span>{item.label}<span aria-hidden="true">↓</span></a>
          ))}
        </nav>
      </section>

      <StudioSequence story="knowledge" />

      <section className={styles.panels} aria-label="Teregon Labs capabilities">
        {capabilities.map((item) => (
          <article id={item.id} key={item.id} tabIndex={-1}>
            <div>
              <div className={styles.category}>
                <MeshIcon label={item.label} shape={item.id === "nature" ? "drop" : item.id === "data" ? "orbit" : "globe"} />
                {item.number} / {item.label}
              </div>
              <h2>{item.title}</h2>
              <p>{item.copy}</p>
              <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              {item.id === "nature" && <Link className="arrow-link" href="/water">Explore Teregon Aqua <span>↗</span></Link>}
            </div>
            <div className={styles.art}>
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 860px) 100vw, 43vw" className="service-art-image" />
              <div className={styles.caption}>
                <span>{item.visualLabel}</span>
                {item.id === "data" && (
                  <div className={styles.example}>
                    <b>Which models need a second visit?</b>
                    <span>Group by model → Filter repeat visits → Review cases</span>
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      <ProjectTimeline
        eyebrow="HOW WE DELIVER / IDEA TO VALUE"
        title="From a messy bottleneck to measurable business value."
        steps={[
          { title: "1. Map the real bottleneck", detail: "We shadow how work actually happens today—finding where your team loses hours to manual copy-pasting, slow lookups, or messy handoffs." },
          { title: "2. Design the simplest fix", detail: "We cut unnecessary steps and sketch a clear workflow your team can use on day one—no bloated software or extra logins." },
          { title: "3. Build & test on real cases", detail: "We ship a working tool fast, test it against your actual customer requests, and keep humans in control of every edge case." },
          { title: "4. Launch & measure value", detail: "You go live with measurable results: faster response times, fewer costly mistakes, and hours saved every week." },
        ]}
      />

      <section className="page-callout">
        <p className="eyebrow">CUSTOM AI / BUILT AROUND BUSINESS WORK</p>
        <h2>Understand the workflow.<br />Build the right system.</h2>
        <Link className="arrow-link" href="/#contact">Talk through a project <span>↗</span></Link>
      </section>
    </div>
  );
}
