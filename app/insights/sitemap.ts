import type { MetadataRoute } from "next";
import { getInsightSitemapEntries } from "@/lib/insightSitemap";

/** Insights-only sitemap (/insights/sitemap.xml). The same pages are also in /sitemap.xml. */
export default function sitemap(): Promise<MetadataRoute.Sitemap> {
  return getInsightSitemapEntries();
}
