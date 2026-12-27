import type { MetadataRoute } from "next";
import { legalLinks, publicLegalLinks, siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const main: MetadataRoute.Sitemap = [
    { url: siteConfig.siteUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.siteUrl}/locales`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
  const visible = siteConfig.legalPagesReady ? [...legalLinks, ...publicLegalLinks] : publicLegalLinks;
  const legal: MetadataRoute.Sitemap = visible.map((link) => ({
    url: `${siteConfig.siteUrl}${link.href}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.2,
  }));
  return [...main, ...legal];
}
