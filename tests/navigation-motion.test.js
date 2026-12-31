const { describe, expect, test } = require('bun:test');
const { readFileSync } = require('node:fs');

const header = readFileSync(require.resolve('../components/site-header.tsx'), 'utf8');
const template = readFileSync(require.resolve('../app/template.tsx'), 'utf8');
const styles = readFileSync(require.resolve('../app/globals.css'), 'utf8');
const layout = readFileSync(require.resolve('../app/layout.tsx'), 'utf8');

describe('site navigation motion', () => {
  test('shared header marks the current route and closes mobile navigation after selection', () => {
    expect(header).toContain('usePathname');
    expect(header).toContain('aria-current');
    expect(header).toContain('onClick={closeMenus}');
    expect(header).toContain('ref={productsMenu}');
    expect(header).toContain('productsMenu.current.open = false');
    expect(header).toContain('mobileMenu.current.open = false');
  });

  test('route template uses React view transitions while the header remains a stable layout anchor', () => {
    expect(template).toContain('ViewTransition');
    expect(template).toContain('nav-enter');
    expect(template).toContain('nav-exit');
    expect(layout).toContain('<SiteHeader />');
    expect(layout).toContain('<main id="main-content"');
  });

  test('nav states and page transitions have reduced-motion fallbacks', () => {
    expect(styles).toMatch(/\.desktop-nav>a::after/);
    expect(styles).toMatch(/\.desktop-nav\s*\[aria-current=page\]/);
    expect(styles).toContain('::view-transition-new(.nav-enter)');
    expect(styles).toContain('::view-transition-old(.nav-exit)');
    expect(styles).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?::view-transition-new\(\.nav-enter\)/);
  });
});

test('page and image loading share motion-safe placeholders without delaying content', () => {
  const loading = readFileSync(require.resolve('../app/loading.tsx'), 'utf8');
  const image = readFileSync(require.resolve('../components/loading-image.tsx'), 'utf8');
  expect(loading).toContain('role="status"');
  expect(loading).toContain('shimmer-bg');
  expect(image).toContain('shimmer-bg');
  expect(image).toContain('onLoad=');
  expect(image).toContain('onError=');
  expect(loading + image).not.toContain('setTimeout');
  expect(styles).toMatch(/prefers-reduced-motion: reduce\)\s*\{\s*\.shimmer-bg\s*\{\s*animation: none/);
});

test('skip link stays clipped until keyboard focus', () => {
  expect(styles).toContain('.skip-link:not(:focus-visible) { clip-path: inset(50%); }');
});

test('adaptive navigation protects keyboard focus and open menus, with optional motion', () => {
  expect(header).toContain('window.addEventListener("scroll", updateHeader, { passive: true })');
  expect(header).toContain('window.removeEventListener("scroll", updateHeader)');
  const motion = readFileSync(require.resolve('../components/site-header.module.css'), 'utf8');
  expect(motion).toContain('[data-hidden]:not(:has(:focus-visible, details[open]))');
  expect(motion).toContain('@media (prefers-reduced-motion: no-preference)');
});
