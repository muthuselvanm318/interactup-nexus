import { ECOSYSTEM_INITIATIVES } from "@/data/ecosystem";
import { SITE_CONFIG } from "@/data/site-config";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const staticRoutes = [
    "",
    "/about",
    "/ecosystem",
    "/opportunities",
    "/find-your-circle",
    "/speaker-booth",
    "/linkedin-builder",
    "/streak-simulator",
    "/students",
    "/colleges",
    "/partners",
    "/community",
    "/innovation",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" || route === "/opportunities" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const ecosystemEntries: MetadataRoute.Sitemap = ECOSYSTEM_INITIATIVES.map((item) => ({
    url: `${baseUrl}/ecosystem/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticEntries, ...ecosystemEntries];
}
