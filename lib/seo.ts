import type { Metadata } from "next";

export const siteUrl = "https://vexoradesign.co";

export function pageMetadata({ title, description, keywords, path }: {
  title: string;
  description: string;
  keywords: string[];
  path: string;
}): Metadata {
  const url = new URL(path, siteUrl).toString();
  return {
    title, description, keywords,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Vexora", locale: "en_US", title, description, url },
    twitter: { card: "summary", title, description },
  };
}
