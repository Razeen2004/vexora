import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="brand" aria-label="Vexora home">
              <Logo />
            </Link>
            <p>A 3D, 2D, and graphic design studio crafting motion that moves people.</p>
          </div>
          <div className="footer-cols">
            <nav className="footer-col" aria-label="Footer navigation">
              <span className="t">Studio</span>
              <Link href="/#services">Services</Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/#process">Process</Link>
              <Link href="/contact">Contact</Link>
            </nav>
            <div className="footer-col">
              <span className="t">Connect</span>
              <p className="footer-connect-note">Have something in mind?</p>
              <a href="mailto:vexoradesign96@gmail.com" className="footer-email">vexoradesign96@gmail.com <span aria-hidden="true">↗</span></a>
              <Link href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Vexora. All rights reserved.</span>
          <a href="#top" className="back-to-top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
