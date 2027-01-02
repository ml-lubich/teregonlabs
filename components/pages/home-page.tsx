"use client";

import { OrderFlow } from "../order-flow";
import { StudioSequence } from "../studio-sequence";
import { MeshIcon } from "../mesh-icon";
import Image from "../loading-image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { ServiceOfferings } from "../service-offerings";
import { CountUpStat } from "../count-up-stat";

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";
const contactHref = (subject: string) => contactEmail ? `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}` : "/#contact";

const capabilities = [
  {
    number: "01",
    label: "KNOWLEDGE",
    title: "Make information accessible.",
    copy: "Search manuals, policies, and past cases together. Open the exact passage behind each answer.",
    image: "/assets/mesh/ai-workflow.webp",
    alt: "Three-dimensional mesh with luminous points moving across a flowing information landscape",
  },
  {
    number: "02",
    label: "AUTOMATION",
    title: "Make workflows reliable.",
    copy: "Check each request against your rules and send exceptions to the person who can resolve them.",
    image: "/assets/mesh/support-automation.webp",
    alt: "Original support automation artwork representing a case moving through evidence checks",
  },
  {
    number: "03",
    label: "INTELLIGENCE",
    title: "Make decisions informed.",
    copy: "Group recurring issues across support conversations so your team can see what needs attention.",
    image: "/assets/mesh/software-architecture.webp",
    alt: "Original software architecture artwork representing connected business systems",
  },
];

const experienceLogos = [
  { name: "Apple", src: "/logos/apple.svg", width: 40, height: 40, tone: "mono" },
  { name: "Walmart", src: "/logos/walmart.svg", width: 150, height: 40, tone: "mono" },
  { name: "Lawrence Berkeley National Laboratory", src: "/logos/berkeley-lab.svg", width: 184, height: 40, tone: "mono" },
  { name: "Honda Innovations", src: "/logos/honda-innovations.svg", width: 40, height: 40, tone: "mono" },
  { name: "University of California, Berkeley", src: "/logos/uc-berkeley.svg", width: 132, height: 40, tone: "mono" },
  { name: "Seaside", src: "/logos/seaside.svg", width: 40, height: 40, tone: "color" },
  { name: "ERIA Events", src: "/logos/eria-wordmark.png", width: 66, height: 40, tone: "mono" },
];

const heroHeadlines = [
  ["Intelligence for", "a complex world."],
  ["Support answers", "with sources."],
  ["Software built", "around your team."],
];

const caseStudies = [
  {
    title: "Support automation",
    category: "PRIOR TEAM / SUPPORT AUTOMATION",
    summary: "A support assistant selected over a competing AI pilot.",
    detail: "The prior team reported about $2M in annual support savings. The manufacturer’s roughly $2M ARR was company context, not revenue attributable to the assistant.",
    proof: { value: "≈ $2M / year", label: "prior team reported support savings" },
    image: "/assets/mesh/support-triage.webp",
    alt: "Illustrative workflow mesh for support case evidence checks and human review",
    href: "/support-automation",
    deckHref: "/support-automation-deck",
  },
  {
    title: "Support knowledge",
    category: "PRIOR TEAM / SUPPORT KNOWLEDGE",
    summary: "Keep support knowledge editable, searchable, and sourced.",
    detail: "When guidance changes, a copied answer can go stale. Editors update one shared library. Reps see the relevant passage and can open the original before replying.",
    proof: { value: "≈ $200K", label: "prior team reported annual savings" },
    image: "/assets/mesh/support-knowledge.webp",
    alt: "Illustrative knowledge book connected to source documents",
    href: "/support-knowledge",
    deckHref: "/support-knowledge-deck",
  },
  {
    title: "Support operations",
    category: "PRIOR TEAM / CUSTOMER OPERATIONS",
    summary: "See recurring support issues across customer conversations.",
    detail: "A shared view groups service events so teams can follow recurring customer issues over time.",
    proof: { value: "≈ $188K", label: "prior team reported annual savings" },
    image: "/assets/mesh/support-operations.webp",
    alt: "Illustrative mesh grouping customer support events into issue patterns",
    href: contactHref("Discuss service intelligence"),
  },
];

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      data-scroll-reveal
      className={`translate-y-5 opacity-0 transition duration-700 ease-out data-[revealed=true]:translate-y-0 data-[revealed=true]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 ${className}`}
    >
      {children}
    </div>
  );
}

function SupportStory() {
  const [age, setAge] = useState(8);
  const [step, setStep] = useState(0);
  const inPeriod = age <= 12;
  const shape = step === 2 ? "globe" : step === 1 ? "orbit" : "drop";
  const stages = [
    ["Find the right source", "Model A · Warranty §2", "The standard warranty covers parts for 12 months from purchase. A technician must confirm the cause of failure."],
    ["Build a grounded answer", "Draft reply · Based on §2", inPeriod
      ? "Your pump is within the 12-month warranty period. Please send your receipt and serial number so our technician can check the fault."
      : "The standard 12-month period has ended. If you bought an extended plan, please send the agreement so we can check your coverage."],
    ["Route work to the right person", inPeriod ? "Technician review" : "Service plan review", inPeriod
      ? "The technician gets the draft, warranty clause and purchase date together. They check the fault before approving a repair."
      : "A specialist checks for extended coverage before quoting a repair. The draft stays on hold until review."],
  ];
  return (
    <section className="support-story" id="support-demo" aria-labelledby="demo-title">
      <div className="story-layout" data-period={inPeriod ? "standard" : "expired"}>
        <div className="story-art">
          <div className="story-model">
            <MeshIcon key={age} label={`${shape} model`} shape={shape} />
          </div>
          <div className="story-caption">
            <p className="eyebrow">SUPPORT / INTERACTIVE EXAMPLE</p>
            <h2 id="demo-title">“Is my repair covered?”</h2>
            <p>Change the purchase date to see how the draft reply and review process change.</p>
          </div>
        </div>
        <div className="story-console">
          <div className="story-label">PUMP FAILURE / PURCHASE DATE</div>
          <div className="story-options" role="group" aria-label="Time since purchase">
            {[8, 16].map(months => <button key={months} aria-pressed={age === months}
              onClick={() => { setAge(months); setStep(1); }}>{months} months ago</button>)}
          </div>
          <p className="story-status" role="status">
            {inPeriod ? `${12 - age} months left on the warranty` : `Standard warranty ended ${age - 12} months ago`}
          </p>
          <div className="story-stages">
            {stages.map(([title, label, text], i) => (
              <div key={title}>
                <button type="button" aria-expanded={step === i} aria-controls={`stage-${i}`} onClick={() => setStep(step === i ? -1 : i)}>
                  <span>0{i + 1}</span>{title}<span aria-hidden="true">{step === i ? "−" : "+"}</span>
                </button>
                <div id={`stage-${i}`} hidden={step !== i} aria-live="polite">
                  <strong>{label}</strong><p>{text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="story-links">
            <a href="/demos">Open interactive demos ↗</a>
            <Link href="/support-automation">Read the case study ↗</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function WaterDropMotion() {
  const pondRef = useRef<HTMLCanvasElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const canvas = pondRef.current;
    const photo = photoRef.current;
    if (!canvas || !photo) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let disposed = false;
    let loading = false;
    let pond: ReturnType<typeof import("../pond").createPond>;
    const sync = () => {
      const active = visible && !reducedMotion.matches && !document.hidden;
      if (pond) pond.run(active);
      else if (active && !loading && photo.naturalWidth) {
        loading = true;
        import("../pond").then(({ createPond }) => {
          if (disposed) return;
          pond = createPond(canvas, photo);
          sync();
        }).catch(() => { /* The forest photo remains visible. */ });
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    function lost(event: Event) {
      event.preventDefault();
      pond?.run(false);
      pond?.destroy();
      pond = undefined;
    }
    function restored() {
      loading = false;
      sync();
    }
    observer.observe(canvas);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    photo.addEventListener("load", sync);
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      photo.removeEventListener("load", sync);
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      pond?.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-[300px] overflow-hidden rounded-[1.4rem] border border-white/15 shadow-[0_25px_70px_#07120e55] sm:min-h-[400px]">
      <Image ref={photoRef} src="/assets/water-droplet-pond.webp" alt="A water droplet falling into a forest pond and forming ripples" fill sizes="(max-width: 767px) 100vw, 52vw" className="object-cover" />
      <canvas ref={pondRef} tabIndex={-1} role="button" aria-label="Make a ripple in the pond" className="peer absolute inset-0 h-full w-full touch-pan-y invisible opacity-0 data-active:visible data-active:cursor-crosshair focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-lime-200" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-5 left-5 hidden rounded-full border border-white/30 bg-[#071c18bb] p-3 text-lime-100 peer-data-active:block">
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 9a6 6 0 1 1 12 0M7.5 8a3.6 3.6 0 1 1 7 0" opacity=".7" />
          <path d="M9.4 16V7a1.6 1.6 0 0 1 3.2 0v7-2a1.7 1.7 0 0 1 3.4 0v2-1a1.7 1.7 0 0 1 3.4 0v2a1.7 1.7 0 0 1 3.4 0v3c0 5-2.5 8-7 8-3 0-5-1-7-4l-4-6c-.9-1.6 1-3.2 2.5-2Z" />
        </svg>
      </span>
    </div>
  );
}

export function HomePage() {
  const [paused, setPaused] = useState(false);
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [headlinePhase, setHeadlinePhase] = useState("shown");
  const heroRef = useRef<HTMLElement>(null);
  const heroVisualRef = useRef<HTMLDivElement>(null);
  const heroMeshRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = heroMeshRef.current?.querySelector("canvas");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let last = 0;
    let time = 0;

    function draw(now: number) {
      if (!canvas || !ctx) return;
      if (!motion.matches) frame = requestAnimationFrame(draw);
      if (last && now - last < 32) return;
      time += Math.min(now - last, 50) / 1000;
      last = now;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);
      const columns = Math.ceil(width / 22);
      let previous: number[][] = [];
      for (let row = 0; row <= 26; row++) {
        const z = row / 26;
        const depth = 1 / (1.65 - z * .65);
        const points = [];
        ctx.beginPath();
        for (let i = 0; i <= columns; i++) {
          const x = i / columns - .5;
          const wave = Math.sin(10*x + 4*z - time*.65) + .45*Math.cos(17*x - 6*z + time*.8);
          const px = width * (.5 + x * depth * 1.7);
          const py = height * (.38 + depth * (.42*z + .105*wave));
          points.push([px, py]);
          ctx.lineTo(px, py);
          if (row && i % 2 === 0) {
            ctx.lineTo(previous[i][0], previous[i][1]);
            ctx.moveTo(px, py);
          }
        }
        ctx.strokeStyle = "rgb(184 255 224 / " + (.16 + .48*Math.sin(Math.PI*z)) + ")";
        ctx.stroke();
        ctx.fillStyle = "#e1ffc0";
        if (row % 5 === 0) {
          for (let i = row % 8; i <= columns; i += 8) {
            ctx.beginPath();
            ctx.arc(points[i][0], points[i][1], 2.5, 0, 2*Math.PI);
            ctx.fill();
          }
        }
        previous = points;
      }
    }

    const refresh = () => {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const scale = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      last = 0;
      draw(performance.now());
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    window.addEventListener("resize", refresh);
    document.addEventListener("visibilitychange", refresh);
    motion.addEventListener("change", refresh);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", refresh);
      document.removeEventListener("visibilitychange", refresh);
      motion.removeEventListener("change", refresh);
    };
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let timer = 0;
    let active = true;
    const schedule = () => {
      timer = window.setTimeout(() => {
        setHeadlinePhase("exit");
        timer = window.setTimeout(() => {
          if (!active) return;
          setHeadlineIndex((index) => (index + 1) % heroHeadlines.length);
          setHeadlinePhase("enter");
          timer = window.setTimeout(() => {
            if (!active) return;
            setHeadlinePhase("shown");
            schedule();
          }, 40);
        }, 280);
      }, 5800);
    };
    const stopForReducedMotion = () => {
      if (!motion.matches) return;
      active = false;
      window.clearTimeout(timer);
      setHeadlinePhase("shown");
    };

    motion.addEventListener("change", stopForReducedMotion);
    schedule();
    return () => {
      active = false;
      window.clearTimeout(timer);
      motion.removeEventListener("change", stopForReducedMotion);
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktopPointer = window.matchMedia("(min-width: 801px) and (hover: hover) and (pointer: fine)");
    const targets = document.querySelectorAll<HTMLElement>("[data-scroll-reveal]");

    let observer: IntersectionObserver | undefined;
    if (reducedMotion || !desktopPointer.matches || !("IntersectionObserver" in window)) {
      targets.forEach((target) => { target.dataset.revealed = "true"; });
    } else {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.revealed = "true";
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.02, rootMargin: "0px" });
      observer = revealObserver;
      targets.forEach((target) => revealObserver.observe(target));
    }

    if (reducedMotion || !desktopPointer.matches) return () => observer?.disconnect();

    const hero = heroRef.current;
    const visual = heroVisualRef.current;
    const mesh = heroMeshRef.current;
    if (!hero || !visual || !mesh) return () => observer?.disconnect();

    const handleMove = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      visual.style.setProperty("--pan-x", `${-x * 48}px`);
      visual.style.setProperty("--pan-y", `${-y * 32}px`);
      visual.style.setProperty("--glow-x", `${x * 100}%`);
      visual.style.setProperty("--glow-y", `${y * 100}%`);
      visual.style.translate = `${x * -7}px ${y * -6}px`;
      mesh.style.translate = `${x * 13}px ${y * 10}px`;
    };
    const reset = () => {
      for (const key of ["--pan-x", "--pan-y", "--glow-x", "--glow-y"]) visual.style.removeProperty(key);
      visual.style.translate = "0 0";
      mesh.style.translate = "0 0";
    };

    hero.addEventListener("pointermove", handleMove, { passive: true });
    hero.addEventListener("pointerleave", reset, { passive: true });
    return () => {
      observer?.disconnect();
      hero.removeEventListener("pointermove", handleMove);
      hero.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div className="w-full">
      <section ref={heroRef} className="hero hero-home">
        <div ref={heroVisualRef} className="hero-visual" role="img" aria-label="Highlands landscape with a flowing wire mesh">
          <div ref={heroMeshRef} className="hero-flow-visual" aria-hidden="true"><canvas /></div>
          <div className="visual-shade" />
        </div>

        <div className="hero-copy">
          <p className="eyebrow mb-7">APPLIED INTELLIGENCE / ENGINEERING STUDIO</p>
          <h1 aria-label="Intelligence for a complex world." className="hero-headline max-w-[18ch] text-[clamp(2.75rem,6vw,6.5rem)] font-medium leading-[.96] tracking-[-.075em]">
            <span className="hero-headline-phrase" data-phase={headlinePhase} aria-hidden="true">
              <span>{heroHeadlines[headlineIndex][0]}</span>
              <span className="hero-headline-accent">{heroHeadlines[headlineIndex][1]}</span>
            </span>
          </h1>
          <p className="lede mt-7 max-w-[44ch] text-[1.0625rem] font-normal leading-[1.65] tracking-[-0.01em] text-[#dde7df] sm:text-[1.1875rem] sm:leading-[1.6]">
            Practical AI, automation, and custom software for growing teams. Search your docs, draft sourced replies, and route edge cases to the right person.
          </p>
          <div className="hero-actions mt-8 flex flex-wrap items-center gap-5">
            <Link className="inline-flex min-h-14 items-center justify-between gap-8 rounded-md bg-[#e4ebdc] px-5 text-sm font-medium text-[#17271f] transition hover:-translate-y-0.5 hover:bg-white" href="#selected-work">Explore our work <span aria-hidden="true">↗</span></Link>
            <a className="inline-flex min-h-12 items-center gap-3 text-sm text-[#e3e9df] transition hover:text-[#c5d89e]" href="#walkthrough">See 3D demos <span aria-hidden="true">↓</span></a>
            <a className="inline-flex min-h-12 items-center gap-3 text-sm text-[#e3e9df] transition hover:text-[#c5d89e]" href={contactHref("Talk with Teregon")}>Start a conversation <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <aside className="hero-proof" aria-label="Selected work and practice">
          <Link {...cardMotion} className="hero-proof-card" href="/work">
            <MeshIcon shape="globe" />
            <span className="hero-proof-kicker">CLIENT WORK</span>
            <strong>ERIA + W3 Sourcing</strong>
            <span>Live websites and connected workflows</span>
            <b aria-hidden="true">↗</b>
          </Link>
          <Link {...cardMotion} className="hero-proof-card" href="#team-systems">
            <MeshIcon shape="orbit" />
            <span className="hero-proof-kicker">PRIOR TEAM SYSTEMS</span>
            <strong>Support AI + knowledge</strong>
            <span>Source-linked support tools</span>
            <b aria-hidden="true">↗</b>
          </Link>
          <Link {...cardMotion} className="hero-proof-card hero-proof-card-aqua" href="/water">
            <MeshIcon shape="drop" />
            <span className="hero-proof-kicker">WATER PRACTICE</span>
            <strong>Water operations</strong>
            <span>Support · service · watershed systems</span>
            <b aria-hidden="true">↗</b>
          </Link>
        </aside>
      </section>

      <section style={{ background: "#050708" }} className="bg-[#050708] px-5 pb-10 pt-3 text-[#f8faf8] sm:px-8 lg:px-[8vw]" aria-labelledby="experience-logos-title">
        <div className="mx-auto grid max-w-[1320px] gap-5 border-t border-white/15 pt-6 md:grid-cols-[.7fr_1.3fr] md:items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.16em] text-[#c2efc6]">TEAM EXPERIENCE</p>
            <h2 id="experience-logos-title" className="mt-2 text-lg font-medium tracking-[-.03em]">Where our team has worked.</h2>
            <p className="mt-2 max-w-[44ch] text-xs leading-5 text-[#b9d1c1]">Prior team experience and collaborations, not Teregon Labs clients.</p>
          </div>
          <div className="experience-reel" data-paused={paused}>
            <div className="logo-window">
              <div className="logo-track">
                {[0, 1].map(copy => (
                  <div className="logo-set" key={copy} aria-hidden={copy === 1}>
                    {experienceLogos.map(logo => (
                      <Image key={logo.name} src={logo.src} alt={logo.name} width={logo.width}
                        height={logo.height} loading="eager" unoptimized className={logo.tone} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SupportStory />
      <StudioSequence />
      <OrderFlow />

      <section className="bg-[#050706] px-5 py-12 sm:px-8 md:py-16 lg:px-[8vw]" aria-labelledby="capabilities-title">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><p className="mb-4 font-mono text-[10px] uppercase tracking-[.16em] text-[var(--muted)]">WHAT WE BUILD</p><h2 id="capabilities-title" className="max-w-[18ch] text-4xl font-medium leading-[1.02] tracking-[-.07em] sm:text-5xl">What your team can do.</h2></div>
            <Link className="border-b border-[var(--line)] pb-2 text-sm" href="/work">All capabilities <span className="ml-3 text-[var(--moss)]">↗</span></Link>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {capabilities.map((capability) => (
              <Reveal key={capability.number} className="h-full scroll-panel">
                <Link href={`/work#${capability.number === "01" ? "ai" : capability.number === "02" ? "data" : "build"}`} {...cardMotion} className="capability-card group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[#141c17] transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_48px_#18231d14]">
                  <div className="relative aspect-[1.8] overflow-hidden bg-[linear-gradient(145deg,#141c17,#1d2f23)]">
                    <Image src={capability.image} alt={capability.alt} fill sizes="(max-width: 767px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.035]" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#141c17bb] px-3 py-2 font-mono text-[9px] tracking-[.12em] text-[#e7eddf]">{capability.number} / {capability.label}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-xl font-medium tracking-[-.04em]">{capability.title}</h3>
                    <p className="mt-3 max-w-[38ch] text-sm leading-6 text-[var(--muted)]">{capability.copy}</p>
                    <span className="mt-auto self-end pt-6 text-lg text-[var(--moss)] transition group-hover:translate-x-1" aria-hidden="true">↗</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StudioSequence gallery />

      <section id="offerings" className="scroll-mt-24 bg-[linear-gradient(120deg,#050706_0%,#1d2f23_100%)] px-5 py-12 text-[#f8faf8] sm:px-8 md:py-16 lg:px-[8vw]" aria-labelledby="offerings-title">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="mb-9 grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
            <div><p className="mb-4 font-mono text-[10px] uppercase tracking-[.16em] text-[#c2efc6]">SERVICES</p><h2 id="offerings-title" className="max-w-[16ch] text-4xl font-medium leading-[1.02] tracking-[-.07em] sm:text-5xl md:text-6xl">A starting point, shaped to your team.</h2></div>
            <p className="max-w-[50ch] text-sm leading-7 text-[#b9d1c1]">These are named services we configure and build with each team. They are not standalone off-the-shelf products. Teregon Aqua is our focused water practice.</p>
          </Reveal>
          <Reveal><ServiceOfferings /></Reveal>
        </div>
      </section>

      <section id="selected-work" className="scroll-mt-24 bg-[var(--paper)] px-5 py-12 sm:px-8 md:py-16 lg:px-[8vw]" aria-labelledby="projects-title">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><p className="mb-4 font-mono text-[10px] uppercase tracking-[.16em] text-[var(--muted)]">REVENUE &amp; BUSINESS IMPACT</p><h2 id="projects-title" className="max-w-[16ch] text-4xl font-medium leading-[1.02] tracking-[-.07em] sm:text-5xl md:text-6xl">Condensing hours into microsecond decisions.</h2></div>
            <p className="max-w-[44ch] text-sm leading-6 text-[var(--muted)]">Reliable AI, deterministic guardrails, and production orchestration that move revenue — including Brio&apos;s $170M Costco product line, cutting resolution time from 20–60 minutes down to 5 seconds. Free audit available, no charge to you.</p>
          </Reveal>
          <div className="mb-10 grid gap-4 sm:grid-cols-3">
            <CountUpStat value={170} prefix="$" suffix="M+" label="Costco revenue line supported" />
            <CountUpStat value={5} suffix="s" label="Down from 20–60 min lookup time" />
            <CountUpStat value={50} suffix="+" label="Production techs & internal users" />
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal className="h-full">
              <ProjectCard
                title="ERIA Events"
                url="https://www.eria.co/"
                caseHref="/eria"
                image="/assets/project-eria.jpg"
                alt="Screenshot of the live ERIA Events website"
                eyebrow="HOSPITALITY & EVENTS / LIVE CLIENT BUILD"
                body="Built ERIA’s public site for Bay Area venues, experiences, and events. A private admin portal and workflow automations support the team behind the site; venue stories lead visitors to event inquiries."
                tags={["VENUE & EVENT PAGES", "PRIVATE ADMIN TOOLS", "WORKFLOW AUTOMATION"]}
                stack="NEXT.JS · REACT · SANITY CMS"
              />
            </Reveal>
            <Reveal className="h-full">
              <ProjectCard
                title="W3 Sourcing"
                url="https://www.w3sourcing.com/"
                image="/assets/project-w3sourcing.jpg"
                alt="Screenshot of the live W3 Sourcing website"
                eyebrow="EXECUTIVE SEARCH / LIVE CLIENT BUILD"
                body="Built and deployed a responsive site for a principal-led search firm. Practice pages connect its methodology, results, and leadership context to a direct inquiry path."
                tags={["PRACTICE PAGES", "METHODOLOGY + RESULTS", "DIRECT INQUIRY"]}
                stack="NEXT.JS · REACT · TYPESCRIPT"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section id="team-systems" className="bg-[#050706] px-5 py-12 sm:px-8 md:py-16 lg:px-[8vw]" aria-labelledby="team-systems-title">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="mb-8 grid gap-5 md:grid-cols-[1fr_.65fr] md:items-end">
            <div><p className="mb-4 font-mono text-[10px] uppercase tracking-[.16em] text-[var(--muted)]">PRIOR TEAM PRODUCT EXPERIENCE</p><h2 id="team-systems-title" className="max-w-[16ch] text-4xl font-medium leading-[1.02] tracking-[-.07em] sm:text-5xl">Inside three support systems.</h2></div>
            <p className="text-sm leading-6 text-[var(--muted)]">Prior team product experience. These systems inform our work today; they were not Teregon client engagements.</p>
          </Reveal>
          <div className="grid gap-4 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <Reveal key={study.title} className="h-full scroll-panel">
                <article {...cardMotion} className="group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--paper)]">
                  <div className="relative aspect-[1.32] overflow-hidden bg-[#141c17]">
                    <Image src={study.image} alt={study.alt} fill sizes="(max-width: 1023px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1712cc] to-transparent px-4 pb-4 pt-12 font-mono text-[9px] uppercase tracking-[.12em] text-white/85">{study.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-2xl font-medium tracking-[-.05em]">{study.title}</h3>
                    <p className="mt-2 font-medium leading-6 text-[var(--ink)]">{study.summary}</p>
                    <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{study.detail}</p>
                    {study.proof && (
                      <div className="mt-5 flex items-baseline gap-3 border-y border-[var(--line)] py-3">
                        <strong className="text-4xl font-semibold tracking-[-.06em] tabular-nums text-transparent bg-clip-text bg-gradient-to-br from-emerald-300 via-green-400 to-sky-400">
                          {study.proof.value}
                        </strong>
                        <span className="font-mono text-[9px] uppercase tracking-[.12em] text-[var(--muted)]">{study.proof.label}</span>
                      </div>
                    )}
                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
                      <Link className="border-b border-[var(--line)] pb-2 text-sm" href={study.href}>{study.title === "Support operations" ? "Discuss a similar system" : "Read the case study"} <span className="ml-2 text-[var(--moss)]">↗</span></Link>
                      {study.deckHref && <Link className="border-b border-[var(--line)] pb-2 text-sm" href={study.deckHref}>View presentation <span className="ml-2 text-[var(--moss)]">↗</span></Link>}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[linear-gradient(120deg,#050706_0%,#1d2f23_100%)] px-5 py-12 text-[#f8faf8] sm:px-8 md:py-16 lg:px-[8vw]" aria-labelledby="aqua-title">
        <div className="mx-auto grid max-w-[1320px] items-center gap-8 md:grid-cols-[.9fr_1.1fr] md:gap-14">
          <Reveal>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[.16em] text-[#c2efc6]">TEREGON AQUA / WATER PRACTICE</p>
            <h2 id="aqua-title" className="max-w-[12ch] text-4xl font-medium leading-[1.02] tracking-[-.07em] sm:text-5xl md:text-6xl">AI for water-product service.</h2>
            <p className="mt-5 max-w-[49ch] text-sm leading-7 text-[#b9d1c1]">We configure support automation for filtration and appliance teams: search product manuals, retrieve policy, draft evidence-based replies, and review recurring service questions.</p>
            <Link className="mt-7 inline-flex min-h-12 items-center gap-8 rounded-md border border-white/30 px-5 text-sm transition hover:border-[#bed19e] hover:text-[#c2efc6]" href="/water">Explore Teregon Aqua <span aria-hidden="true">↗</span></Link>
          </Reveal>
          <Reveal><WaterDropMotion /></Reveal>
        </div>
      </section>

      <section id="contact" className="closing section-pad">
        <p className="eyebrow">CONTACT</p>
        <div className="closing-row">
          <h2>Start a<br />project.</h2>
          <a className="button button-dark" href={contactHref("I have a problem for Teregon")}>
            Email the team <span>↗</span>
          </a>
        </div>
        <div className="contact-panel">
          <div>
            <h3>What needs to change?</h3>
            <p>Tell us how your team works today, where it slows down, and what a better result would look like.</p>
          </div>
          {contactEmail ? <form id="teregon-contact" className="contact-form" action={`mailto:${contactEmail}`} method="GET">
            <div className="contact-fields">
              <label htmlFor="contact-name">Name<input id="contact-name" name="name" autoComplete="name" required /></label>
              <label htmlFor="contact-email">Email<input id="contact-email" name="email" type="email" autoComplete="email" required /></label>
              <label htmlFor="contact-project">Project summary<textarea id="contact-project" name="body" rows={4} required /></label>
            </div>
            <p className="contact-help" id="contact-help">This opens an email draft in your mail app. The site does not store your message.</p>
            <button className="button button-light" type="submit">Open email draft <span>↗</span></button>
          </form> : <p className="contact-help">Project contact is not configured for this build.</p>}
        </div>
        <div className="closing-foot">
          <span>AI + SOFTWARE · BUILT AROUND REAL WORK</span>
          <span>WATER · WATERSHEDS · FLOW</span>
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ title, url, caseHref, image, alt, eyebrow, body, tags, stack }: {
  title: string;
  url: string;
  caseHref?: string;
  image: string;
  alt: string;
  eyebrow: string;
  body: string;
  tags: string[];
  stack: string;
}) {
  return (
    <article {...cardMotion} className="h-full overflow-hidden rounded-xl border border-[var(--line)] bg-[#141c17] transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_48px_#18231d14]">
      <a href={url} target="_blank" rel="noreferrer" className="group relative block aspect-[1.8] overflow-hidden bg-[#141c17]" aria-label={`Visit the live ${title} website`}>
        <Image src={image} alt={alt} fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-[1.035]" />
        <span className="absolute bottom-4 right-4 rounded-md bg-[#141c17bd] px-3 py-2 font-mono text-[9px] uppercase tracking-[.12em] text-white">LIVE / {title.toUpperCase()} ↗</span>
      </a>
      <div className="p-5 sm:p-7">
        <p className="font-mono text-[9px] uppercase tracking-[.14em] text-[var(--muted)]">{eyebrow}</p>
        <h3 className="mt-3 text-3xl font-medium tracking-[-.06em] sm:text-4xl">{title}</h3>
        <p className="mt-3 max-w-[65ch] text-sm leading-6 text-[var(--muted)]">{body}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${title} project elements`}>
          {tags.map((tag) => <li key={tag} className="rounded-sm border border-[var(--line)] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[.08em] text-[var(--muted)]">{tag}</li>)}
        </ul>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[.08em] text-[var(--muted)]">BUILD / {stack}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          {caseHref && <Link className="inline-flex border-b border-[var(--line)] pb-2 text-sm" href={caseHref}>Read the case study <span className="ml-3 text-[var(--moss)]">↗</span></Link>}
          <a className="inline-flex border-b border-[var(--line)] pb-2 text-sm" href={url} target="_blank" rel="noreferrer">Visit live site <span className="ml-3 text-[var(--moss)]">↗</span></a>
        </div>
      </div>
    </article>
  );
}

const cardMotion = {
  onPointerMove({currentTarget: card, pointerType, clientX, clientY}: React.PointerEvent<HTMLElement>) {
    if (pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", String((clientX - rect.left) / rect.width));
    card.style.setProperty("--my", String((clientY - rect.top) / rect.height));
  },
  onPointerLeave({currentTarget: card}: React.PointerEvent<HTMLElement>) {
    card.style.removeProperty("--mx");
    card.style.removeProperty("--my");
  },
};
