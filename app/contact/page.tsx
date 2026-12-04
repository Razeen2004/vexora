import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Vexora | Start Your Animation & Design Project",
  description: "Tell Vexora about your next 3D animation, 2D explainer or graphic design project. Share your brief, budget and timeline to start a conversation with our studio.",
  keywords: ["contact Vexora", "animation project enquiry", "3D animation services", "2D explainer video", "graphic design services", "motion design studio"],
  path: "/contact",
});

const EMAIL = "vexoradesign96@gmail.com";
const faqs = [
  ["What do I need to get started?", "A short description of your idea, goals, and preferred timeline. Brand assets and visual references are helpful, but a complete brief is not required."],
  ["How much does a project cost?", "Pricing depends on the scope, complexity, and deliverables. We agree on a budget and scope with you before production begins."],
  ["How long will it take?", "Timelines vary by project. Share your target launch date, and we will discuss a realistic schedule and review milestones."],
  ["Can we work together remotely?", "Yes. We collaborate online through shared references, project updates, and feedback at agreed stages."],
];

export default function ContactPage() {
  return (
    <>
      <Nav active="contact" />
      <section id="top" className="contact-hero">
        <div className="container hero-inner">
          <span className="badge"><i />Get in touch</span>
          <h1 className="h1">Let&apos;s talk about <em>your project.</em></h1>
          <p className="lead">Share your idea, timeline, and goals. We will help you find the right creative direction.</p>
          <a href={`mailto:${EMAIL}`} className="mail-pill">{EMAIL}</a>
        </div>
      </section>

      <section className="contact-wrap">
        <div className="container contact-grid">
          <ContactForm />
          <aside className="side" aria-label="Project enquiry guidance">
            <div className="card">
              <span className="eyebrow">Getting started</span>
              <h3>A few details go a long way</h3>
              <ul className="brief-list">
                <li>What you want to create and who it is for.</li>
                <li>Your preferred timeline and approximate budget.</li>
                <li>Any brand assets or visual references.</li>
              </ul>
              <p>We will review your enquiry and follow up to discuss the scope and next steps.</p>
            </div>
            <div className="card">
              <h3>Prefer email?</h3>
              <p>Send your brief, references, or questions directly to the studio.</p>
              <a href={`mailto:${EMAIL}`} className="more contact-email">{EMAIL} →</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">After you get in touch</span>
            <h2 className="h2">What happens <em>next?</em></h2>
          </div>
          <div className="grid-3">
            <div className="card">
              <span className="eyebrow">01</span>
              <h3>Review your brief</h3>
              <p>We look at your goals, references, and project requirements.</p>
            </div>
            <div className="card">
              <span className="eyebrow">02</span>
              <h3>Discuss the details</h3>
              <p>Together, we clarify the creative direction, deliverables, and timing.</p>
            </div>
            <div className="card">
              <span className="eyebrow">03</span>
              <h3>Agree on a plan</h3>
              <p>We outline the scope, schedule, and cost before production begins.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="faq">
        <div className="inner">
          <div className="sec-head">
            <span className="eyebrow">Good to know</span>
            <h2 className="h2">Before we <em>get started</em></h2>
          </div>
          <div className="list">
            {faqs.map(([q, a]) => (
              <div className="item" key={q}><h3>{q}</h3><p>{a}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <div className="cta-box dotgrid">
            <h2>Looking for <em>inspiration?</em></h2>
            <p>Explore our work and discover what we could create together.</p>
            <Link href="/portfolio" className="btn lg">View our portfolio →</Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
