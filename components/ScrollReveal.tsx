"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

// Elements that fade/slide in as they enter the viewport. Siblings are staggered.
const TARGETS = [
  ".hero-inner > *",
  ".industries .container > *",
  ".sec-head",
  ".work-head > .btn",
  ".grid-3 > *",
  ".testimonial-grid > *",
  ".work-grid > *",
  ".filters",
  ".faq .sec-head",
  ".step",
  ".metric",
  ".testimonial .inner > *",
  ".cta-box > *",
  ".form",
  ".side > *",
  ".faq .item",
  ".footer-top",
].join(",");

export default function ScrollReveal() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (pathname.startsWith("/admin")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    els.forEach((el) => {
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      const i = Math.max(0, siblings.indexOf(el));
      el.style.setProperty("--d", `${Math.min(i, 6) * 70}ms`);
      el.classList.add("reveal");
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));

    // Fallback for jumps (anchor links, fast scrolls): anything already above the viewport bottom is shown.
    let raf = 0;
    const sweep = () => {
      raf = 0;
      els.forEach((el) => {
        if (!el.classList.contains("in") && el.getBoundingClientRect().top < window.innerHeight * 0.94) {
          el.classList.add("in");
          io.unobserve(el);
        }
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sweep);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      io.disconnect();
      els.forEach((el) => el.classList.remove("reveal", "in"));
    };
  }, [pathname]);

  return null;
}
