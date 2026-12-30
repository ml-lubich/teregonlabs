const { describe, expect, test } = require('bun:test');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { readFileSync } = require('node:fs');
const { ServiceOfferings, offerings } = require('../components/service-offerings.tsx');
const styles = readFileSync(require.resolve('../app/theme-subpages.css'), 'utf8');
const globalStyles = readFileSync(require.resolve('../app/globals.css'), 'utf8');

describe('Teregon service offerings', () => {
  test('renders six named, concrete offerings with shared particle fields', () => {
    const html = renderToStaticMarkup(React.createElement(ServiceOfferings));
    expect(offerings).toHaveLength(6);
    for (const phrase of [
      'Teregon Aqua', 'Teregon Oasis', 'Teregon Aquifer', 'Teregon Zephyr', 'Teregon Equinox', 'Teregon Terra',
      'manual-grounded troubleshooting', 'warranty workflows',
      'drafts replies from approved product and policy material', 'versioned knowledge base',
      'deterministic checks', 'service demand', 'field records',
    ]) expect(html.toLowerCase()).toContain(phrase.toLowerCase());
    expect((html.match(/<svg /g) || []).length).toBe(0);
    expect((html.match(/class="service-offering-particle orbit-\d"/g) || []).length).toBe(96);
    expect((html.match(/aria-hidden="true"/g) || []).length).toBe(13);
    expect(new Set(offerings.map((offer) => offer.name)).size).toBe(6);
  });

  test('each service is a whole-card link to its detail section', () => {
    const html = renderToStaticMarkup(React.createElement(ServiceOfferings));
    for (const id of ['aqua', 'oasis', 'aquifer', 'zephyr', 'equinox', 'terra']) {
      expect(offerings.some((offer) => offer.href === `/products#${id}`)).toBe(true);
      expect(html).toContain(`href="/products#${id}"`);
      expect(html).toContain(`data-service="${id}"`);
    }
    expect((html.match(/<a /g) || [])).toHaveLength(6);
    expect(html).not.toContain('<button');
  });

  test('service art, scroll reveals, mobile carousel, and shimmer honor motion and touch', () => {
    const html = renderToStaticMarkup(React.createElement(ServiceOfferings));
    expect((html.match(/class="[^"]*service-offering-field/g) || [])).toHaveLength(6);
    expect(html).toContain('service-title-shimmer');
    expect(globalStyles).toContain('@import "tw-shimmer";');
    expect(styles).toContain('scroll-snap-type: x mandatory');
    expect(styles).toContain('animation-timeline: view()');
    expect(styles).toContain('perspective(1100px)');
    expect(styles).toContain('service-particle-swirl');
    expect(styles).toContain('pointer: fine');
    expect(styles).toContain('prefers-reduced-motion: reduce');
    expect(styles).toContain('.service-offering-field { position: absolute; z-index: 0; inset: 0; overflow: hidden;');
    expect(styles).toContain('background-size: 18px 23px, 29px 31px');
  });
});

test('every product summary has its own wireframe', () => {
  const { ProductsPage } = require('../components/pages/products-page.tsx');
  const html = renderToStaticMarkup(React.createElement(ProductsPage));
  expect(html.match(/<\/p>\s*<canvas/g)).toHaveLength(6);
  expect(html.match(/role="button"/g)?.length).toBeGreaterThanOrEqual(6);
  const meshes = require('../components/pages/product-meshes.json');
  expect(new Set(offerings.map(o => JSON.stringify(meshes[o.mark]))).size).toBe(6);
});

test('About has one keyboard-controlled sculpture and decorative practice models', () => {
  const { AboutPage } = require('../components/pages/about-page.tsx');
  const html = renderToStaticMarkup(React.createElement(AboutPage));
  expect(html.match(/<canvas/g)).toHaveLength(4);
  expect(html.match(/aria-label="Rotate /g)).toHaveLength(1);
  expect(html).toContain("lg:grid-cols-3");
  expect(html).toContain("studio-contours");
});

test('the studio sequence supports direct navigation on both pages', () => {
  const { StudioSequence } = require('../components/studio-sequence.tsx');
  const html = renderToStaticMarkup(React.createElement(StudioSequence));
  expect(html.match(/<button/g)).toHaveLength(4);
  for (const page of ['home', 'about']) {
    expect(readFileSync(require.resolve(`../components/pages/${page}-page.tsx`), 'utf8')).toContain('<StudioSequence />');
  }
});

test('workflow models expose four steps, an active explanation and keyboard rotation', () => {
  const { StudioSequence } = require('../components/studio-sequence.tsx');
  for (const [page, story] of Object.entries({work:'knowledge', approach:'warranty', products:'orders', water:'water'})) {
    const html = renderToStaticMarkup(React.createElement(StudioSequence, {story}));
    expect(html).toContain('aria-label="Rotate');
    expect(html.match(/<button/g)).toHaveLength(4);
    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(readFileSync(require.resolve(`../components/pages/${page}-page.tsx`), 'utf8')).toContain(`<StudioSequence story="${story}"`);
  }
});

test('homepage links to the four interactive models', () => {
  const { StudioSequence } = require('../components/studio-sequence.tsx');
  const home = readFileSync(require.resolve('../components/pages/home-page.tsx'), 'utf8');
  expect(home).toContain('href="#walkthrough"');
  expect(home).toContain('<StudioSequence gallery />');
  const html = renderToStaticMarkup(React.createElement(StudioSequence, {gallery:true}));
  expect(html).toContain('id="walkthrough"');
  expect(html.match(/<option/g)).toHaveLength(4);
});
