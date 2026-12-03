"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

// Branded transition: runs on first load and stays visible briefly during navigation.
export default function PageLoader() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startedAt = useRef(0);
  const minVisibleMs = 550;

  const clear = () => {
    if (timer.current) clearInterval(timer.current);
    if (hideTimer.current) clearTimeout(hideTimer.current);
  };

  const start = useCallback(() => {
    clear();
    startedAt.current = Date.now();
    setVisible(true);
    setProgress(8);
    timer.current = setInterval(() => {
      // trickle towards 90% but never reach it until finished
      setProgress((p) => (p < 90 ? p + (90 - p) * 0.12 : p));
    }, 180);
  }, []);

  const finish = useCallback(() => {
    clear();
    const wait = Math.max(0, minVisibleMs - (Date.now() - startedAt.current));
    hideTimer.current = setTimeout(() => {
      setProgress(100);
      hideTimer.current = setTimeout(() => {
        setVisible(false);
        setTimeout(() => setProgress(0), 300);
      }, 400);
    }, wait);
  }, []);

  // first load
  useEffect(() => {
    start();
    if (document.readyState === "complete") {
      const t = setTimeout(finish, 400);
      return () => clearTimeout(t);
    }
    window.addEventListener("load", finish, { once: true });
    return () => window.removeEventListener("load", finish);
  }, [start, finish]);

  // route change complete
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    finish();
  }, [pathname, finish]);

  // internal link clicked -> start
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target === "_blank" || !a.href) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      start();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [start]);

  useEffect(() => clear, []);

  if (pathname.startsWith("/admin")) return null;

  return (
    <div className={`loader${visible ? " is-visible" : ""}`} aria-hidden="true">
      <div className="loader-center">
        <div className="loader-logo"><Logo /></div>
        <div className="loader-line"><span style={{ width: `${progress}%` }} /></div>
        <span className="loader-label">Setting the scene</span>
      </div>
    </div>
  );
}
