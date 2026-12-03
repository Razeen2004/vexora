"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function Hero({ children }: { children: ReactNode }) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const enabled = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0;
    let y = 0;

    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      hero.style.setProperty("--glow-opacity", "0");
    };
    const move = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = hero.getBoundingClientRect();
        hero.style.setProperty("--glow-x", `${x - rect.left}px`);
        hero.style.setProperty("--glow-y", `${y - rect.top}px`);
        hero.style.setProperty("--glow-opacity", "1");
      });
    };

    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", hide);
    hero.addEventListener("pointercancel", hide);
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("blur", hide);
    enabled.addEventListener("change", hide);
    return () => {
      hide();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", hide);
      hero.removeEventListener("pointercancel", hide);
      window.removeEventListener("scroll", hide);
      window.removeEventListener("blur", hide);
      enabled.removeEventListener("change", hide);
    };
  }, []);

  return (
    <section id="top" className="hero" ref={heroRef}>
      <div className="hero-dot-glow" aria-hidden="true" />
      {children}
    </section>
  );
}
