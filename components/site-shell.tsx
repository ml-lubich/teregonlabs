import Link from "next/link";
export { GuideWidget } from "@/components/site-guide";

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <Link className="site-brand footer-brand" href="/" aria-label="Teregon Labs home">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>teregon<small>LABS</small></span>
        </Link>
        <nav aria-label="Footer navigation">
          <Link href="/work">Work</Link>
          <Link href="/approach">Approach</Link>
          <Link href="/about">About Teregon</Link>
          <Link href="/water">Water</Link>
        </nav>
        <span className="footer-copyright">© 2026 TEREGON LABS</span>
        <a className="footer-email" href={contactEmail ? `mailto:${contactEmail}` : "/#contact"}>{contactEmail ? `EMAIL ${contactEmail}` : "CONTACT TEREGON"} ↗</a>
        <span className="site-credit">DESIGN &amp; ENGINEERING / TEREGON LABS</span>
      </div>
      <div aria-hidden="true" className="footer-wordmark">Teregon Labs</div>
    </footer>
  );
}
