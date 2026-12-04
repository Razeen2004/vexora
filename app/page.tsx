import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Portfolio from "@/components/Portfolio";
import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Vexora | 3D Animation, Motion Design & Graphic Design",
  description: "Bring your brand to life with Vexora. Explore custom 3D product animations, 2D explainers, motion graphics and graphic design for your next campaign.",
  keywords: ["Vexora", "3D animation studio", "2D animation", "motion design", "product animation", "graphic design", "brand animation"],
  path: "/",
});

const industries = [
  "E-commerce & Retail",
  "Real Estate",
  "Food & Hospitality",
  "Gaming & Entertainment",
  "Education",
  "Tech & Startups",
  "Fashion & Beauty",
];

const services = [
  {
    t: "3D Animation",
    d: "Cinematic product reveals and detailed 3D visuals, crafted with considered lighting, materials, and movement.",
    l: "Explore 3D work",
    icon: (
      <>
        <path d="M12 2 L21 7 V17 L12 22 L3 17 V7 Z" />
        <path d="M12 2 V12 M12 12 L21 7 M12 12 L3 7" />
      </>
    ),
  },
  {
    t: "2D Animation",
    d: "Explainers, character animation, and motion graphics that make your message clear and engaging.",
    l: "Explore 2D work",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M9.5 9 L15 12 L9.5 15 Z" />
      </>
    ),
  },
  {
    t: "Graphic Design",
    d: "Brand identities, campaign artwork, and social content that give your business a consistent visual presence.",
    l: "Explore design work",
    icon: (
      <>
        <path d="M4 20 L8 16 L11 19 L20 10" />
        <circle cx="17" cy="7" r="3" />
      </>
    ),
  },
];

const steps = [
  { t: "Discover", d: "We define your goals, audience, scope, and timeline." },
  { t: "Concept & Storyboard", d: "We shape the story and visual direction before production." },
  { t: "Production", d: "We bring the concept to life, with clear points for feedback." },
  { t: "Review & Delivery", d: "We refine the details and deliver the agreed formats for your channels." },
];

export default function Home() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <Hero>
        <div className="container hero-inner">
          <span className="badge"><i />3D · 2D · Motion studio</span>
          <h1 className="h1">
            We turn ideas into <span className="mark">unforgettable</span> <em>motion.</em>
          </h1>
          <p className="lead">
            Vexora is an animation and design studio creating cinematic 3D, expressive 2D, and distinctive brand visuals.
          </p>
          <div className="cta-row">
            <Link href="#work" className="btn primary lg">View our work <span className="btn-arrow" aria-hidden="true">→</span></Link>
            <Link href="/contact" className="btn lg">Tell us your idea</Link>
          </div>
        </div>
      </Hero>

      {/* INDUSTRIES */}
      <section className="industries">
        <div className="container">
          <span className="eyebrow">Where we show up</span>
          <h2 className="ind-title">Creative work across industries</h2>
          <div className="tags">
            {industries.map((name) => (
              <span key={name} className="tag">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section">
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">What we do</span>
            <h2 className="h2">Three crafts. <em>One studio.</em></h2>
            <p className="sec-lead">Animation and design shaped around your brand, audience, and goals.</p>
          </div>
          <div className="grid-3">
            {services.map((s, i) => (
              <div className="card service-card" key={s.t}>
                <div className="top">
                  <div className="icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={["var(--primary)", "var(--accent)", "#f4f4f6"][i]} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                      {s.icon}
                    </svg>
                  </div>
                  <span className="idx">0{i + 1}</span>
                </div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <Link href="#work" className="more">{s.l} →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOWCASE */}
      <section id="work" className="section alt">
        <div className="container">
          <div className="work-head">
            <div className="sec-head">
              <span className="eyebrow">Selected work</span>
              <h2 className="h2">Recent <em>projects</em></h2>
              <p className="sec-lead">A selection of product animations and brand stories.</p>
            </div>
            <Link href="/contact" className="btn">Start a project →</Link>
          </div>
          <Portfolio moreCard />
        </div>
      </section>

      {/* PROCESS */}
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">Made for your next move</span>
            <h2 className="h2">Bring your next idea <em>to life.</em></h2>
          </div>
          <div className="grid-3">
            <div className="card">
              <h3>Launch a product</h3>
              <p>Showcase its features with a striking reveal, detailed visuals, and campaign assets.</p>
            </div>
            <div className="card">
              <h3>Explain an idea</h3>
              <p>Turn complex messages into clear, engaging stories your audience can understand.</p>
            </div>
            <div className="card">
              <h3>Build your brand</h3>
              <p>Create a consistent visual presence across your website, social channels, and campaigns.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">Why Vexora</span>
            <h2 className="h2">Creative work with <em>purpose.</em></h2>
            <p className="sec-lead">A focused studio, a clear process, and craft that keeps your audience in view.</p>
          </div>
          <div className="grid-3">
            <div className="card">
              <h3>Story before spectacle</h3>
              <p>We start with what your audience needs to understand, feel, or remember.</p>
            </div>
            <div className="card">
              <h3>One creative partner</h3>
              <p>3D, 2D, and graphic design work together under one consistent visual direction.</p>
            </div>
            <div className="card">
              <h3>Made to be useful</h3>
              <p>Every asset is planned for the channels, formats, and goals that matter to your business.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section testimonial-section">
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">Client perspective</span>
            <h2 className="h2">Good work should feel good <em>to work through.</em></h2>
          </div>
          <Testimonials />
        </div>
      </section>

      <section id="process" className="section">
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">How we work</span>
            <h2 className="h2">From brief to <em>final render</em></h2>
          </div>
          <div className="grid-4">
            {steps.map((s, i) => (
              <div className="step" key={s.t}>
                <span className="n">0{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="cta">
        <div className="container">
          <div className="cta-box dotgrid">
            <h2>Ready to bring your <em>story to life?</em></h2>
            <p>Tell us what you have in mind. Let&apos;s create something worth sharing.</p>
            <Link href="/contact" className="btn primary lg">Start a project <span className="btn-arrow" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
