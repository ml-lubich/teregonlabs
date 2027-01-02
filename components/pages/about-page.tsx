import { StudioSequence } from "../studio-sequence";
import { MeshIcon } from "../mesh-icon";
import Image from "../loading-image";
import Link from "next/link";

const team = [
  {
    number: "01 / CEO & RESEARCH",
    name: "Misha Lubich",
    href: "https://www.mishalubich.com/",
    linkedin: "https://www.linkedin.com/in/misha-lubich",
    image: "/assets/team-misha.webp",
    width: 1122,
    height: 1402,
    framing: "object-[center_28%]",
    alt: "Misha Lubich",
    bio: "Misha leads Teregon Labs. He built machine learning pipelines at Berkeley Lab and has published six papers on hydrology and environmental science.",
  },
  {
    number: "02 / AI SYSTEMS",
    name: "Joseph Heupler",
    href: "https://www.josephheupler.com/",
    linkedin: "https://www.linkedin.com/in/joseph-heupler",
    image: "/assets/team-joseph.webp",
    width: 896,
    height: 1088,
    framing: "object-top origin-top",
    alt: "Joseph Heupler",
    bio: "Joseph builds AI agents for business operations. He works on how they find relevant sources and how teams evaluate their answers.",
  },
  {
    number: "03 / MACHINE LEARNING",
    name: "Yuvaraj Tankala",
    href: "https://yuvarajt.com/",
    linkedin: "https://www.linkedin.com/in/yuvaraj-tankala-725822194",
    image: "/assets/team-yuvaraj.webp",
    width: 1600,
    height: 1200,
    framing: "origin-bottom scale-[1.32]",
    alt: "Yuvaraj Tankala",
    bio: "Yuvaraj is a machine learning engineer and published researcher. He turns AI research into software for startups and production teams.",
  },
];

const experience = ["EchoStar", "Apple", "Walmart", "Lawrence Berkeley Lab", "Honda Innovations", "UC Berkeley", "Water product support"];

export function AboutPage() {
  return (
    <div className="w-full">
      <section id="team" aria-labelledby="team-title" className="bg-[var(--forest)] bg-[image:var(--canopy)] px-5 py-12 text-[#f5f8ee] md:px-[7vw] md:py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 grid items-center gap-6 lg:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] tracking-[.16em] text-[#c6eda5]">ABOUT TEREGON / FOUNDING TEAM</p>
              <h1 id="team-title" className="mt-5 text-[clamp(2.1rem,9.7vw,3.8rem)] lg:text-[clamp(2.2rem,3.55vw,3.125rem)] font-medium leading-[.98] tracking-[-.065em]">Meet the people<br />behind <em className="not-italic text-[#c6eda5]">Teregon.</em></h1>
            </div>
            <div className="w-44 justify-self-center self-center [&_.mesh-icon]:text-[#c6eda5]! lg:w-[min(17vw,220px)] [&_.mesh-icon]:w-full!">
              <MeshIcon shape="trefoil" label="trefoil" pitch={.15} />
            </div>
            <div className="max-w-[43ch] text-base leading-7 text-[#d5e6de] lg:text-base xl:text-lg">
              <p>We’re a small Bay Area team of engineers and researchers. We build software that helps people find answers, review cases and manage water systems.</p>
              <Link href="/approach" className="mt-4 inline-flex gap-6 border-b border-[#c6eda5]/60 py-2 text-sm text-[#c6eda5]">How we work <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-3">
            {team.map(person => (
              <article key={person.name}>
                <a href={person.href} target="_blank" rel="noreferrer" className="group block">
                  <div className="aspect-square overflow-hidden rounded-2xl bg-[#244636]">
                    <Image src={person.image} alt={person.alt} width={person.width} height={person.height}
                      loading="eager" unoptimized
                      className={`h-full w-full object-cover ${person.framing} motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:transform-[scale(1.03)] motion-safe:group-focus-visible:transform-[scale(1.03)]`} />
                  </div>
                  <p className="mt-5 font-mono text-[10px] tracking-[.12em] text-[#c6eda5]">{person.number}</p>
                  <h2 className="mt-2 flex items-center justify-between gap-2 text-[clamp(1.35rem,2.4vw,2.5rem)] font-medium leading-tight tracking-[-.05em]">{person.name} <span className="text-xl text-[#c6eda5]" aria-hidden="true">↗</span></h2>
                </a>
                <p className="mt-3 max-w-[42ch] text-sm leading-6 text-[#d5e6de]">{person.bio}</p>
                <a href={person.linkedin} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[.1em] text-[#c6eda5] underline-offset-4 hover:underline">
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
          <aside className="mt-12 grid gap-5 border-t border-white/20 pt-7 text-sm text-[#d5e6de] lg:grid-cols-[1fr_2fr]" aria-label="Prior team experience">
            <div>
              <p className="font-mono text-[11px] tracking-[.12em] text-[#c6eda5]">PRIOR TEAM EXPERIENCE</p>
              <p className="mt-2 text-xs">These are prior roles and research, not Teregon clients.</p>
            </div>
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
              {experience.map(organization => <li key={organization}>{organization}</li>)}
            </ul>
          </aside>
        </div>
      </section>

      <StudioSequence />
      <section id="divisions" aria-labelledby="about-divisions-title" className="relative isolate overflow-hidden px-5 py-14 text-[#f5f8ee] md:px-[7vw] md:py-24">
        <svg aria-hidden="true" className="studio-contours" viewBox="0 0 1440 600" preserveAspectRatio="none" fill="none" stroke="currentColor">
          {Array.from({ length: 26 }, (_, i) => (
            <path key={i} d={`M0 ${320+i*12} C310 ${630+i*9} 440 ${160+i*16} 760 ${380+i*10} S1170 ${400+i*14} 1440 ${90+i*11}`} />
          ))}
        </svg>
        <div className="mx-auto grid max-w-[1200px] gap-6 lg:grid-cols-3">
          <div>
            <p className="eyebrow text-[#c6eda5]!">THE TEREGON STUDIO</p>
            <h2 id="about-divisions-title" className="mt-4 text-[clamp(2.6rem,3.9vw,3.5rem)] font-medium leading-none tracking-[-.06em]">Frontier AI for<br />boring industries.</h2>
          </div>
          <div className="lg:col-span-2">
            {[
              {name: "Teregon Labs", href: "/work", copy: "We connect manuals, case history and business software so teams can check sources and review AI drafts before they go out."},
              {name: "Teregon Aqua", href: "/water", copy: "Our water practice helps service teams troubleshoot filtration equipment and brings watershed data into operational decisions."},
            ].map(practice => (
              <Link key={practice.href} href={practice.href} className="scroll-panel group grid grid-cols-[20%_1fr] items-center gap-4 sm:gap-6 border-t border-white/25 py-6">
                <div className="[&_.mesh-icon]:w-full!">
                  <MeshIcon shape={practice.href === "/water" ? "drop" : "orbit"} />
                </div>
                <div>
                  <h3 className="flex justify-between text-xl sm:text-3xl tracking-[-.04em]">{practice.name}<span aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1">↗</span></h3>
                  <p className="mt-3 max-w-[60ch] leading-7 text-[#d5e6de]">{practice.copy}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-callout">
        <p className="eyebrow">START WITH A REAL WORKFLOW</p>
        <h2>Have a project<br />in mind?</h2>
        <Link className="button button-light" href="/#contact">Start a conversation <span>↗</span></Link>
      </section>
    </div>
  );
}
