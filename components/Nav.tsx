import Link from "next/link";
import Logo from "./Logo";

export default function Nav({ active }: { active?: "contact" | "portfolio" }) {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/" className="brand" aria-label="Vexora home">
          <Logo priority />
        </Link>
        <nav aria-label="Primary" className="nav-links">
          <Link href="/#services" className="nav-link">Services</Link>
          <Link href="/portfolio" aria-current={active === "portfolio" ? "page" : undefined} className={active === "portfolio" ? "nav-link active" : "nav-link"}>Portfolio</Link>
          <Link href="/#process" className="nav-link">Process</Link>
          <Link href="/contact" aria-current={active === "contact" ? "page" : undefined} className={active === "contact" ? "nav-link active" : "nav-link"}>Contact</Link>
        </nav>
        <Link href={active === "contact" ? "#form" : "/contact"} className="btn light nav-cta">Start a project <span className="btn-arrow" aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}
