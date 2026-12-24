import type { MetadataRoute } from "next";
import { SITEMAP_PAGES, absoluteUrl } from "@/lib/sitemapData";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: page.lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
