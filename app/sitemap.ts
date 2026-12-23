import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { getInsightSitemapEntries } from "@/lib/insightSitemap";

const SITE_URL = "https://adwatertech.com";

/**
 * Site pages with the date their content last changed. Update the date when a page's content changes.
 * Set `ko` when a Korean version exists at /ko<path>.
 */
const pages: { path: string; updated: string; ko?: boolean; koUpdated?: string }[] = [
  { path: "/", updated: "2026-12-23", ko: true, koUpdated: "2026-12-23" },
  { path: "/ecm-technology/", updated: "2026-08-25", ko: true },
  { path: "/solutions/", updated: "2026-12-23", ko: true, koUpdated: "2026-12-23" },
  { path: "/solutions/tap-water/", updated: "2026-08-25" },
  { path: "/solutions/sewage-treatment/", updated: "2026-08-25" },
  { path: "/solutions/industrial-wastewater/", updated: "2026-08-25", ko: true },
  { path: "/solutions/water-reuse/", updated: "2026-08-25", ko: true },
  { path: "/solutions/desalination/", updated: "2026-08-25" },
  { path: "/solutions/pool-spa/", updated: "2026-12-23", ko: true, koUpdated: "2026-12-23" },
  { path: "/projects/", updated: "2026-08-25" },
  { path: "/projects/global/", updated: "2026-08-25" },
  { path: "/projects/domestic/", updated: "2026-08-25" },
  ...projects.map((project) => ({ path: `/projects/${project.slug}/`, updated: "2026-08-25" })),
  { path: "/pilots/", updated: "2026-08-25", ko: true },
  { path: "/materials/", updated: "2026-08-25" },
  { path: "/team/", updated: "2026-08-25" },
  { path: "/partnership/", updated: "2026-08-25" },
  { path: "/about/", updated: "2026-08-25" },
  { path: "/contact/", updated: "2026-08-25" }
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteEntries = pages.flatMap(({ path, updated, ko, koUpdated }) => {
    const url = `${SITE_URL}${path}`;
    if (!ko) {
      return [{ url, lastModified: updated }];
    }

    const koUrl = `${SITE_URL}/ko${path}`;
    const alternates = { languages: { en: url, ko: koUrl, "x-default": url } };
    return [
      { url, lastModified: updated, alternates },
      { url: koUrl, lastModified: koUpdated ?? updated, alternates }
    ];
  });

  return [...siteEntries, ...(await getInsightSitemapEntries())];
}
