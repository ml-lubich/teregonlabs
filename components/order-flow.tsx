"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./order-flow.module.css";

const cases = [
  {
    name: "Standard order", input: "Carton order", source: "Inventory", check: "Stock available",
    outcome: "Reserve the cartons and send a pick list to the warehouse.",
  },
  {
    name: "Low stock", input: "Carton order", source: "Inventory", check: "Short shipment", review: true,
    outcome: "Hold the order. A planner checks the next delivery and decides whether to split the shipment.",
  },
  {
    name: "Replacement filter", input: "Filter request", source: "Parts catalog", check: "Model matches",
    outcome: "Match the purifier model to its approved cartridge and send the available part to the picking queue.",
  },
  {
    name: "Part lookup", input: "Pump request", source: "Service manual", check: "Model missing", review: true,
    outcome: "The manual lists two pump variants. A technician asks for the model number before selecting a part.",
  },
];

const icons = {
  order: "M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5M12 12v10M7.5 4.5l9 5",
  source: "M4 3h13a2 2 0 0 1 2 2v16H6a2 2 0 0 1-2-2z M4 19a2 2 0 0 1 2-2h13M8 8h7M8 12h4",
  check: "M12 2l10 10-10 10L2 12z M8 12l3 3 5-6",
  ship: "M2 17V5h13v12H8M2 17h2M15 9h4l3 5v3h-1M15 17h2 M8 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0M21 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
  review: "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1",
};

function Node({ icon, text, active = true }: { icon: keyof typeof icons; text: string; active?: boolean }) {
  return (
    <div className={styles.node} aria-hidden={!active}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <path d={icons[icon]} />
      </svg>
      {text}
    </div>
  );
}

export function OrderFlow() {
  const [selected, setSelected] = useState(0);
  const example = cases[selected];
  const [run, setRun] = useState(0);
  const board = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .55) setRun(n => n + 1);
    }, {threshold: .55});
    observer.observe(board.current!);
    return () => observer.disconnect();
  }, []);
  const ship = "M0 50 C58 50 42 1 100 1";
  const review = "M0 50 C58 50 42 99 100 99";
  return (
    <section id="order-flow" className={styles.section} aria-labelledby="flow-title">
      <div className={styles.inner}>
        <p className={styles.label}>Deterministic guardrails / Real workflow</p>
        <h2 id="flow-title">Automate the obvious. Escalate the risky.</h2>
        <p style={{ maxWidth: "56ch", color: "var(--muted)", marginBottom: "24px", fontSize: "15px", lineHeight: 1.6 }}>
          Most teams stall between manual spreadsheets and unguarded chatbots. Every Teregon workflow checks real source records first — resolving clear requests in seconds and routing ambiguous ones to a human with full evidence.
        </p>
        <div className={styles.controls} role="group" aria-label="Choose a sample order">
          {cases.map(({name}, i) => (
            <button key={name} type="button" aria-pressed={selected === i} onClick={() => { setSelected(i); setRun(n => n + 1); }}>{name}</button>
          ))}
        </div>
        <div ref={board} className={styles.board} data-running={run > 0} data-review={!!example.review}>
          <div className={styles.diagram} key={run}>
            <Node icon="order" text={example.input} />
            <span className={styles.wire} />
            <Node icon="source" text={example.source} />
            <span className={styles.wire} />
            <Node icon="check" text={example.check} />
            <svg className={styles.fork} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d={ship} />
              <path pathLength="1" d={review} />
              <path className={styles.marker} pathLength="1" d={example.review ? review : ship} />
            </svg>
            <div className={styles.routes}>
              <Node icon="ship" text="Warehouse" active={!example.review} />
              <Node icon="review" text="Human review" active={example.review} />
            </div>
          </div>
          <div className={styles.outcome}>
            <p role="status"><strong>{example.review ? "Human review" : "Warehouse"}</strong>{example.outcome}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
