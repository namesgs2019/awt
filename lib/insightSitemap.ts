import type { MetadataRoute } from "next";
import { getBloggerNewsPosts, getBloggerPosts, getBloggerResourcePosts } from "@/lib/blogger";
import type { NormalizedBloggerPost } from "@/types/blogger";

const INSIGHTS_URL = "https://adwatertech.com/insights";

function lastModified(post: NormalizedBloggerPost) {
  return post.updated || post.published || undefined;
}

function sectionEntries(section: string, posts: NormalizedBloggerPost[]): MetadataRoute.Sitemap {
  const newest = posts.map(lastModified).filter((date): date is string => Boolean(date));
  newest.sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  return [
    { url: `${INSIGHTS_URL}/${section}/`, lastModified: newest[0] },
    ...posts.map((post) => ({
      url: `${INSIGHTS_URL}/${section}/${post.slug}/`,
      lastModified: lastModified(post)
    }))
  ];
}

/** Insights list pages and every published post, built from Blogger at deploy time. */
export async function getInsightSitemapEntries(): Promise<MetadataRoute.Sitemap> {
  const [journal, resources, news] = await Promise.all([
    getBloggerPosts(),
    getBloggerResourcePosts(),
    getBloggerNewsPosts()
  ]);

  return [
    ...sectionEntries("journal", journal),
    ...sectionEntries("resources", resources),
    ...sectionEntries("news", news)
  ];
}
