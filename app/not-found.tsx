import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | Vexora",
  description: "This page could not be found. Return to Vexora's homepage or explore our animation and design portfolio.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="not-found">
        <div className="container not-found-inner">
          <span className="eyebrow">404 — Page not found</span>
          <p className="not-found-code" aria-hidden="true">404<span>.</span></p>
          <h1 className="h1">This scene is <em>missing.</em></h1>
          <p className="sec-lead">The page you&apos;re looking for may have moved, or the link may be incorrect. Let&apos;s get you back to the good stuff.</p>
          <div className="not-found-actions">
            <Link href="/" className="btn primary lg">Back to home <span aria-hidden="true">↗</span></Link>
            <Link href="/portfolio" className="btn lg">Explore our work <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
