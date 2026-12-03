"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/lib/track";

// Privacy-friendly page view tracking (no cookies, no personal data).
export default function Analytics() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    track({ type: "pageview", path: pathname, ref: document.referrer });
  }, [pathname]);
  return null;
}
