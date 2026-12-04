export default function Logo({ priority = false }: { priority?: boolean }) {
  // Pre-sized 360px file (shown at 180px for sharp 2x screens): no runtime image optimizer needed.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/vexora-logo-360.png"
      alt="Vexora"
      width={360}
      height={120}
      className="brand-logo"
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
