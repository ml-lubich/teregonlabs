"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import styles from "./site-header.module.css";

const products = [
  { name: "Teregon Aqua", href: "/products#aqua", detail: "Water industry services" },
  { name: "Teregon Oasis", href: "/products#oasis", detail: "Support automation" },
  { name: "Teregon Aquifer", href: "/products#aquifer", detail: "Grounded knowledge search" },
  { name: "Teregon Zephyr", href: "/products#zephyr", detail: "Workflow agents" },
  { name: "Teregon Equinox", href: "/products#equinox", detail: "Forecasting and planning" },
  { name: "Teregon Terra", href: "/products#terra", detail: "Land and watershed systems" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let anchor = Math.max(0, window.scrollY);
    header.removeAttribute("data-hidden");
    function updateHeader() {
      if (!header) return;
      const y = Math.max(0, window.scrollY);
      header.toggleAttribute("data-scrolled", y > 24);
      const down = y > anchor;
      if (y <= 96 || Math.abs(y - anchor) >= (down ? 16 : 6)) {
        header.toggleAttribute("data-hidden", down && y > 96);
        anchor = y;
      }
    }
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, [pathname]);

  const mobileMenu = useRef<HTMLDetailsElement>(null);
  const productsMenu = useRef<HTMLDetailsElement>(null);
  const closeMenus = () => {
    if (mobileMenu.current) mobileMenu.current.open = false;
    if (productsMenu.current) productsMenu.current.open = false;
  };
  const activePage = (page: string) => pathname === `/${page}`;
  useEffect(() => {
    const menus = [productsMenu.current, mobileMenu.current];
    function dismissOutside(event: Event) {
      for (const menu of menus) {
        if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
      }
    }
    function dismissEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      for (const menu of menus) {
        if (!menu?.open) continue;
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", dismissEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", dismissEscape);
    };
  }, []);

  const serviceLinks = (
    <>
      <Link className="product-menu-overview" href="/products" onClick={closeMenus}>
        <span>Products</span> All services <span aria-hidden="true">→</span>
      </Link>
      {products.map((product, index) => (
        <Link className="product-menu-link" href={product.href} key={product.name} onClick={closeMenus}>
          <span aria-hidden="true">0{index + 1}</span>
          <strong>{product.name}</strong>
          <small>{product.detail}</small>
        </Link>
      ))}
    </>
  );

  return (
    <header ref={headerRef} className={`site-header ${styles.header}`}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-header-inner">
        <Link className="site-brand" href="/" aria-label="Teregon Labs home" onClick={closeMenus}>
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>teregon<small>LABS</small></span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/work" aria-current={activePage("work") ? "page" : undefined} onClick={closeMenus}>Work</Link>
          <Link href="/approach" aria-current={activePage("approach") ? "page" : undefined} onClick={closeMenus}>Approach</Link>
          <details className="products-dropdown" ref={productsMenu}>
            <summary aria-current={activePage("products") ? "page" : undefined}>Products <span aria-hidden="true"></span></summary>
            <div className="products-menu">{serviceLinks}</div>
          </details>
          <Link href="/about" aria-current={activePage("about") ? "page" : undefined} onClick={closeMenus}>About</Link>
          <a href="/demos" onClick={closeMenus}>Demos</a>
        </nav>

        <Link className="header-cta" href="/#contact" onClick={closeMenus}>Start a conversation <span aria-hidden="true">↗</span></Link>

        <details className="mobile-nav" ref={mobileMenu}>
          <summary aria-label="Open navigation menu"><span className="menu-lines" aria-hidden="true" /><span className="mobile-nav-label">Menu</span></summary>
          <nav className="mobile-menu-panel" aria-label="Mobile navigation">
            <Link href="/work" aria-current={activePage("work") ? "page" : undefined} onClick={closeMenus}>Work <span aria-hidden="true">↗</span></Link>
            <Link href="/approach" aria-current={activePage("approach") ? "page" : undefined} onClick={closeMenus}>Approach <span aria-hidden="true">↗</span></Link>
            <div className="mobile-products">{serviceLinks}</div>
            <Link href="/about" aria-current={activePage("about") ? "page" : undefined} onClick={closeMenus}>About <span aria-hidden="true">↗</span></Link>
            <a href="/demos" onClick={closeMenus}>Demos <span aria-hidden="true">↗</span></a>
            <Link className="mobile-menu-cta" href="/#contact" onClick={closeMenus}>Start a conversation <span aria-hidden="true">↗</span></Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
