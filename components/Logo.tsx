import Image from "next/image";

export default function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <Image
      src="/brand/vexora-logo.png"
      alt="Vexora"
      width={2172}
      height={724}
      sizes="(max-width: 600px) 144px, 180px"
      className="brand-logo"
      priority={priority}
    />
  );
}
