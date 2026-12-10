"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";

const products = [
  { name: "Teregon Aqua", href: "/products.html#aqua", detail: "Focused water-industry practice" },
  { name: "Teregon Oasis", href: "/products.html#oasis", detail: "Support automation" },
  { name: "Teregon Aquifer", href: "/products.html#aquifer", detail: "Grounded knowledge search" },
  { name: "Teregon Zephyr", href: "/products.html#zephyr", detail: "Workflow agents" },
  { name: "Teregon Equinox", href: "/products.html#equinox", detail: "Forecasting and planning" },
  { name: "Teregon Terra", href: "/products.html#terra", detail: "Land and watershed systems" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  const productsMenu = useRef<HTMLDetailsElement>(null);
  const closeMenus = () => {
    if (mobileMenu.current) mobileMenu.current.open = false;
    if (productsMenu.current) productsMenu.current.open = false;
  };
  const activePage = (page: string) => pathname === `/${page}.html`;
  const productLink = (product: (typeof products)[number]) => (
    <Link className="product-menu-link" href={product.href} key={product.name} onClick={closeMenus}>
      <span>{product.name}</span>
      <small>{product.detail}</small>
    </Link>
  );

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-header-inner">
        <Link className="site-brand" href="/" aria-label="Teregon Labs home" onClick={closeMenus}>
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>teregon<small>LABS</small></span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/work.html" aria-current={activePage("work") ? "page" : undefined} onClick={closeMenus}>Work</Link>
          <Link href="/approach.html" aria-current={activePage("approach") ? "page" : undefined} onClick={closeMenus}>Approach</Link>
          <details className="products-dropdown" ref={productsMenu}>
            <summary aria-label="Browse configurable services" aria-current={activePage("products") ? "page" : undefined}>Products <span aria-hidden="true">⌄</span></summary>
            <div className="products-menu">
              <Link className="product-menu-link product-menu-overview" href="/products.html" onClick={closeMenus}><span>All services</span><small>Six configurable services</small></Link>
              {products.map(productLink)}
            </div>
          </details>
          <Link href="/about.html" aria-current={activePage("about") ? "page" : undefined} onClick={closeMenus}>About</Link>
        </nav>

        <Link className="header-cta" href="/#contact" onClick={closeMenus}>Start a conversation <span aria-hidden="true">↗</span></Link>

        <details className="mobile-nav" ref={mobileMenu}>
          <summary aria-label="Open navigation menu"><span className="menu-lines" aria-hidden="true" /><span className="mobile-nav-label">Menu</span></summary>
          <nav className="mobile-menu-panel" aria-label="Mobile navigation">
            <Link href="/work.html" aria-current={activePage("work") ? "page" : undefined} onClick={closeMenus}>Work <span aria-hidden="true">↗</span></Link>
            <Link href="/approach.html" aria-current={activePage("approach") ? "page" : undefined} onClick={closeMenus}>Approach <span aria-hidden="true">↗</span></Link>
            <div className="mobile-products">
              <p>Products / configurable services</p>
              <Link className="product-menu-link" href="/products.html" onClick={closeMenus}><span>All services</span><small>Six configurable services</small></Link>
              {products.map(productLink)}
            </div>
            <Link href="/about.html" aria-current={activePage("about") ? "page" : undefined} onClick={closeMenus}>About <span aria-hidden="true">↗</span></Link>
            <Link className="mobile-menu-cta" href="/#contact" onClick={closeMenus}>Start a conversation <span aria-hidden="true">↗</span></Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
