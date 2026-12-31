const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');

const home = readFileSync(require.resolve('../components/pages/home-page.tsx'), 'utf8');
const styles = readFileSync(require.resolve('../app/globals.css'), 'utf8');
const shell = readFileSync(require.resolve('../components/site-shell.tsx'), 'utf8');

test('active homepage reveals content progressively, with mobile and reduced-motion fallbacks', () => {
  assert.match(home, /data-scroll-reveal/);
  assert.match(home, /translate-y-5 opacity-0 transition[\s\S]*?data-\[revealed=true\]:translate-y-0 data-\[revealed=true\]:opacity-100/);
  assert.match(home, /motion-reduce:translate-y-0 motion-reduce:opacity-100/);
  assert.match(home, /const targets = document\.querySelectorAll<HTMLElement>\("\[data-scroll-reveal\]"\)/);
  assert.match(home, /if \(reducedMotion \|\| !desktopPointer\.matches \|\| !\("IntersectionObserver" in window\)\)\s*\{\s*targets\.forEach\(\(target\) => \{ target\.dataset\.revealed = "true"; \}\)/);
  assert.match(home, /new IntersectionObserver\([\s\S]*?threshold: 0\.02, rootMargin: "0px"/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
});

test('homepage does not depend on the retired scroll-stack implementation', () => {
  assert.doesNotMatch(home, /data-scroll-stack-card|scroll-stack\.js|shouldUseCompactScrollStackViewport/);
  assert.doesNotMatch(shell, /data-scroll-stack-card|scroll-stack\.js/);
});

const pond = readFileSync(require.resolve('../components/pond.ts'), 'utf8');

test('the pond displaces its water surface on impact and on direct interaction', () => {
  assert.match(home, /<WaterDropMotion \/>/);
  assert.match(pond, /drawArraysInstanced/);
  assert.match(pond, /reflect\(/);
  assert.match(pond, /fresnel/);
  assert.match(pond, /pointerdown/);
  assert.match(pond, /pointermove/);
  assert.match(pond, /keydown/);
  assert.doesNotMatch(pond, /scrollY|animation-timeline/);
});

test('the pond stops offscreen and preserves the fallback photograph', () => {
  assert.match(home, /water-droplet-pond.webp/);
  assert.match(home, /prefers-reduced-motion: reduce/);
  assert.match(home, /IntersectionObserver/);
  assert.match(home, /visibilitychange/);
  assert.match(pond, /cancelAnimationFrame/);
});

test('order routes wait for visibility and omit replay without requiring motion', () => {
  const flow = readFileSync(require.resolve('../components/order-flow.tsx'), 'utf8');
  const css = readFileSync(require.resolve('../components/order-flow.module.css'), 'utf8');
  assert.match(flow, /IntersectionObserver/);
  assert.doesNotMatch(flow, /Replay route/);
  assert.match(css, /prefers-reduced-motion: no-preference/);
  assert.match(css, /stroke-dashoffset/);
});
