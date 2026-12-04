import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/portfolio", "/contact"].map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
