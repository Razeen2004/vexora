import type { Metadata } from "next";
import { Inter, Playfair_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";
import PageLoader from "@/components/PageLoader";
import ScrollReveal from "@/components/ScrollReveal";
import Analytics from "@/components/Analytics";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-space-grotesk" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Vexora — 3D, 2D & Motion Design Studio",
  description:
    "Vexora is a full-service animation and design studio crafting cinematic 3D renders, character-driven 2D animation, and brand visuals.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${playfair.variable}`}>
      <body>
        <PageLoader />
        <ScrollReveal />
        <Analytics />
        <div className="page">{children}</div>
      </body>
    </html>
  );
}
