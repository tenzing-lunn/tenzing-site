import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const lastModified = new Date(site.now.lastUpdated);
  return ["", "/about", "/resume", "/ask", "/art", ...projects.map((p) => `/projects/${p.slug}`)].map((p) => ({
    url: `${base}${p}`,
    lastModified,
  }));
}
