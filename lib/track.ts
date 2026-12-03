export function track(data: { type: "pageview" | "video"; path?: string; ref?: string; label?: string }) {
  try {
    const body = JSON.stringify({ path: window.location.pathname, ...data });
    if (!navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) {
      fetch("/api/track", { method: "POST", body, keepalive: true });
    }
  } catch {}
}
