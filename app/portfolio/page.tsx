import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import Portfolio from "@/components/Portfolio";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Animation & Motion Design Portfolio | Vexora",
  description: "Explore Vexora's animation portfolio: 3D product reveals, brand animations and motion design. Watch recent projects and find inspiration for your brand.",
  keywords: ["Vexora portfolio", "animation portfolio", "3D product reveals", "product animation examples", "brand animation", "motion design projects"],
  path: "/portfolio",
});

const faqs = [
  ["Can I see more work than what's listed here?", "Yes. This page shows a selection of recent projects. Get in touch and we'll share more examples that match your industry and the style you're after."],
  ["Can you create something similar for my brand?", "Absolutely. Every project here started from a brief. We'll adapt the look, pacing and format to your brand, products and audience."],
  ["What formats do you deliver?", "We deliver in the formats you need — vertical, square or widescreen — sized for social, web, ads or presentations, along with the source files when agreed."],
  ["How do revisions work?", "We share work in progress at key stages so feedback happens early. Revision rounds are agreed upfront and clearly outlined in the project scope."],
  ["How do I start a project?", "Send us a short message with your goals, timeline and any brand assets. We'll reply within one business day with next steps."],
];

export default function PortfolioPage() {
  return (
    <>
      <Nav active="portfolio" />

      <section id="top" className="contact-hero">
        <div className="container hero-inner">
          <span className="badge"><i />Portfolio</span>
          <h1 className="h1">
            Work that <em>moves.</em>
          </h1>
          <p className="lead">A selection of our recent 3D, 2D and motion projects. Tap any piece to watch it.</p>
        </div>
      </section>

      <section className="portfolio-wrap">
        <div className="container">
          <Portfolio filters />
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <div className="cta-box dotgrid">
            <h2>Have a project in <em>mind?</em></h2>
            <p>Tell us about your idea and we&apos;ll get back to you within one business day with next steps.</p>
            <Link href="/contact" className="btn primary lg">Start a project <span className="btn-arrow" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <Faq items={faqs} />

      <Footer />
    </>
  );
}
