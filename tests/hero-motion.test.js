const { describe, expect, test } = require('bun:test');
const { readFileSync } = require('node:fs');

const home = readFileSync(require.resolve('../components/pages/home-page.tsx'), 'utf8');
const water = readFileSync(require.resolve('../components/pages/water-page.tsx'), 'utf8');
const styles = readFileSync(require.resolve('../app/globals.css'), 'utf8');
const theme = readFileSync(require.resolve('../app/theme-subpages.css'), 'utf8');
const guide = readFileSync(require.resolve('../components/site-guide.tsx'), 'utf8');

describe('active Next.js homepage motion and controls', () => {
  test('floating homepage navigation sits on the forest canvas instead of white gutters', () => {
    expect(styles).toMatch(/body:has\(\.hero-home\)\s*\{[^}]*background:\s*var\(--forest\)/);
    expect(styles).toMatch(/body:has\(\.hero-home\) \.site-header\s*\{[^}]*position:\s*fixed;[^}]*width:\s*100%;[^}]*border-radius:\s*0;[^}]*background: transparent/);
    expect(styles).toMatch(/body:has\(\.hero-home\) \.hero-visual\s*\{[^}]*inset:\s*0;[^}]*border-radius:\s*0/);
    expect(styles).toMatch(/@media \(max-width: 760px\)\s*\{[\s\S]*?body:has\(\.hero-home\) \.site-header-inner\s*\{[^}]*min-height:\s*72px/);
  });

  test('hero proof links distinguish live client builds, prior team work, and the water practice', () => {
    expect(home).toContain('className="hero-proof"');
    expect(home).toContain('CLIENT WORK');
    expect(home).toContain('ERIA Events');
    expect(home).toContain('W3 Sourcing');
    expect(home).toContain('PRIOR TEAM SYSTEMS');
    expect(home).toContain('Support AI + knowledge');
    expect(home).toContain('WATER PRACTICE');
    expect(home).toContain('ERIA + W3 Sourcing');
    expect(home).toContain('Water operations');
    expect(styles).toMatch(/body:has\(\.hero-home\) \.hero-proof-card\s*\{[^}]*backdrop-filter:/);
    expect(styles).toMatch(/@media\s*\(max-width:\s*760px\)[\s\S]*?body:has\(\.hero-home\) \.hero-proof\s*\{[^}]*overflow-x:\s*auto/);
  });

  test('homepage capability and case-study cards use distinct visual assets', () => {
    const capabilities = home.match(/const capabilities = \[([\s\S]*?)\n\];/)?.[1] ?? '';
    const studies = home.match(/const caseStudies = \[([\s\S]*?)\n\];/)?.[1] ?? '';
    const sources = [capabilities, studies].join('\n').matchAll(/image:\s*"([^"]+)"/g);
    const images = Array.from(sources, (match) => match[1]);
    expect(images).toHaveLength(6);
    expect(new Set(images).size).toBe(images.length);
  });

  test('Aqua has a responsive, interactive sourced support workspace', () => {
    expect(water).toContain('className="aqua-workspace"');
    expect(water).toContain('setScenario(id)');
    expect(water).toContain('RETRIEVED KNOWLEDGE');
    expect(water).toContain('Awaiting technician review');
    expect(theme).toContain('.aqua-workspace {');
    expect(theme).toContain('.aqua-retrieval>div {');
    expect(theme).toMatch(/@media\(max-width:700px\)[\s\S]*?\.aqua-workspace-head/);
  });

  test('hero pointer parallax is gated to wide fine-pointer, hover-capable, motion-enabled devices', () => {
    expect(home).toContain('window.matchMedia("(min-width: 801px) and (hover: hover) and (pointer: fine)")');
    expect(home).toMatch(/const reducedMotion = window\.matchMedia\("\(prefers-reduced-motion: reduce\)"\)\.matches;[\s\S]*?if \(reducedMotion \|\| !desktopPointer\.matches\) return/);
    expect(home).toContain('hero.addEventListener("pointermove", handleMove, { passive: true })');
    expect(home).toContain('hero.addEventListener("pointerleave", reset, { passive: true })');
    expect(home).toContain('hero.removeEventListener("pointermove", handleMove)');
    expect(home).toContain('hero.removeEventListener("pointerleave", reset)');
  });

  test('parallax is centered on the hero and resets both layers on pointer leave', () => {
    expect(home).toContain('const x = (event.clientX - bounds.left) / bounds.width - 0.5');
    expect(home).toContain('const y = (event.clientY - bounds.top) / bounds.height - 0.5');
    expect(home).toContain('visual.style.translate = `${x * -7}px ${y * -6}px`');
    expect(home).toContain('mesh.style.translate = `${x * 13}px ${y * 10}px`');
    expect(home).toContain('visual.style.translate = "0 0"');
    expect(home).toContain('mesh.style.translate = "0 0"');
  });

  test('hero headline rotates through concrete work with an accessible static label', () => {
    expect(home).toContain('Intelligence for a complex world.');
    expect(home).toContain('heroHeadlines');
    expect(home).toContain('setHeadlinePhase');
    expect(home).toContain('aria-label="Intelligence for a complex world."');
    expect(home).toContain('prefers-reduced-motion: reduce');
    expect(home).toContain('APPLIED INTELLIGENCE / ENGINEERING STUDIO');
    expect(home).toContain('Practical AI, automation, and custom software for growing teams');
    expect(home).toContain('className="hero-flow-visual"');
    expect(home).toContain('Find the right source');
    expect(home).toContain('Build a grounded answer');
    expect(home).toContain('Route work to the right person');
    expect(styles).toContain('.hero-headline-phrase[data-phase="exit"]');
  });

  test('hero headline can wrap within the viewport on narrow screens', () => {
    expect(home).toContain('hero-headline max-w-[18ch]');
    expect(styles).toContain('.hero-headline { min-height: 1.92em; }');
    expect(styles).toContain('.hero-headline { min-height: 2.88em; }');
    expect(styles).toContain('width: min(310px, 24vw, calc(100% - var(--safe-inline-start) - var(--safe-inline-end)))');
    expect(styles).toMatch(/@media \(min-width: 900px\)\s*\{[^}]*\.hero-copy\s*\{[^}]*width:\s*min\(980px, 92%\)/);
    expect(styles).toMatch(/@media \(min-width: 900px\)\s*\{[^}]*\.hero-copy\s*\{[^}]*padding-right:\s*clamp\(16px, 1vw, 24px\)/);
  });

  test('scroll reveals begin as soon as the section peeks into view', () => {
    expect(home).toMatch(/threshold: 0\.02, rootMargin: "0px"/);
  });

  test('Guide and contact controls retain legible, touch-sized targets', () => {
    expect(styles).toMatch(/\.guide-trigger\s*\{[^}]*height:\s*52px/);
    expect(styles).toMatch(/\.guide-composer input\s*\{[^}]*min-height:\s*48px;[^}]*font-size:\s*16px/);
    expect(styles).toMatch(/\.guide-composer button\s*\{[^}]*min-height:\s*48px/);
    expect(styles).toMatch(/@media \(max-width: 760px\) \{[\s\S]*?\.guide-close \{[^}]*width:\s*44px; height:\s*44px/);
    expect(styles).toMatch(/\.guide-prompts button\s*\{[^}]*min-height:\s*44px/);
    expect(guide).toContain('aria-label="Close TeregonAI"');
    expect(home).toMatch(/contactHref\("Talk with Teregon"\)/);
    expect(home).toContain("NEXT_PUBLIC_CONTACT_EMAIL");
    expect(home).toContain('min-h-14 items-center justify-between');
    expect(home).toContain('min-h-12 items-center');
  });
});

test('forest hero pairs near-black with leaf green and limits kinetic type to motion-enabled users', () => {
  const palette = readFileSync(require.resolve('../public/theme.css'), 'utf8');
  expect(palette).toContain('--desaturation: 1;');
  expect(readFileSync(require.resolve('../public/demos/index.html'), 'utf8')).toContain('href="/theme.css"');
  expect(palette).toContain('--forest: #050706;');
  expect(palette).toContain('--moss: #a6e7aa;');
  expect(styles).toMatch(/@media \(prefers-reduced-motion: no-preference\)\s*\{\s*\.hero-headline-phrase > span[^}]*animation: type-rise/);
});

test('public models omit drag prompts and the closing wordmark has a readable surface', () => {
  for (const path of ['studio-sequence', 'mesh-icon', 'pages/home-page', 'pages/products-page']) {
    expect(readFileSync(require.resolve('../components/' + path + '.tsx'), 'utf8')).not.toMatch(/drag to rotate|scroll to explore/i);
  }
  expect(styles).toMatch(/\.closing\s*\{[^}]*color: var\(--ink\)/);
  expect(readFileSync(require.resolve('../components/site-shell.tsx'), 'utf8')).toContain('footer-wordmark');
});
