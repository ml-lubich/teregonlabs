import Link from "next/link";

const offerings = [
  {
    name: "Teregon Aqua", category: "WATER PRACTICE", mark: "aqua", href: "/products.html#aqua",
    summary: "Water filtration and appliance service, with room to follow issues across products, teams, and places.",
    detail: "We configure manual-grounded troubleshooting, warranty workflows, service analytics, and watershed planning around the records a team already has.",
    delivers: ["Product and service support flows", "Water and watershed decision views"],
  },
  {
    name: "Teregon Oasis", category: "SUPPORT AUTOMATION", mark: "oasis", href: "/products.html#oasis",
    summary: "Give customers and service teams a grounded path through repeat product questions.",
    detail: "The configured assistant drafts replies from approved product and policy material, gathers case context, and routes exceptions to a person.",
    delivers: ["Manual-based troubleshooting", "Escalation and review paths"],
  },
  {
    name: "Teregon Aquifer", category: "KNOWLEDGE SEARCH", mark: "aquifer", href: "/products.html#aquifer",
    summary: "Make trusted guidance easy to find, maintain, and trace back to its source.",
    detail: "A versioned knowledge base connects manuals, policies, and case history to search and grounded chat with visible citations.",
    delivers: ["Search and source references", "Maintained knowledge workflows"],
  },
  {
    name: "Teregon Zephyr", category: "WORKFLOW AGENTS", mark: "zephyr", href: "/products.html#zephyr",
    summary: "Move repeatable business work through clear steps and accountable review.",
    detail: "Agents can gather records, summarize cases, and prepare structured actions, with deterministic checks and approval before consequential writes.",
    delivers: ["Workflow and integration design", "Deterministic checks and review"],
  },
  {
    name: "Teregon Equinox", category: "FORECASTING", mark: "equinox", href: "/products.html#equinox",
    summary: "Plan with CRM, product, and service data in one decision view.",
    detail: "Forecasts show service demand and customer or product trends alongside the assumptions and source data behind each estimate.",
    delivers: ["Forecasting and scenario views", "Data models and decision tools"],
  },
  {
    name: "Teregon Terra", category: "LAND SYSTEMS", mark: "terra", href: "/products.html#terra",
    summary: "Connect environmental observations to the land, assets, and decisions around them.",
    detail: "Planning tools can bring field records, land cover, rainfall, and nearby assets into a shared place-based view. These are configured to the available data and use case.",
    delivers: ["Landscape and watershed views", "Data integration for planning"],
  },
] as const;

const particlePositions = [
  [8, 74], [17, 43], [25, 84], [34, 58], [42, 27], [49, 76], [57, 48], [64, 88],
  [70, 32], [76, 66], [82, 44], [89, 79], [94, 24], [29, 19], [60, 14], [96, 56],
] as const;

function OfferingField() {
  return (
    <span className="service-offering-field" aria-hidden="true">
      {particlePositions.map(([x, y], index) => (
        <i key={`${x}-${y}`} className={`service-offering-particle orbit-${index % 4}`} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-((index % 8) * 0.46)}s` }} />
      ))}
    </span>
  );
}

export function ServiceOfferings() {
  return (
    <>
    <p className="service-offering-swipe" aria-hidden="true">SWIPE TO EXPLORE <span>↗</span></p>
    <div className="service-offering-grid" role="region" aria-label="Six configurable Teregon services">
      {offerings.map((offer, index) => (
        <Link href={offer.href} key={offer.name} className="service-offering-card group" data-service={offer.mark}>
          <OfferingField />
          <div className="service-offering-card-top">
            <p className="service-offering-category">0{index + 1} / {offer.category}</p>
          </div>
          <h3 className="service-offering-title shimmer shimmer-speed-110 shimmer-repeat-delay-1800 service-title-shimmer">{offer.name}</h3>
          <p className="service-offering-summary">{offer.summary}</p>
          <p className="service-offering-detail">{offer.detail}</p>
          <ul className="service-offering-deliverables">
            {offer.delivers.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <span className="service-offering-arrow" aria-hidden="true">↗</span>
        </Link>
      ))}
    </div>
    </>
  );
}

export { offerings };
