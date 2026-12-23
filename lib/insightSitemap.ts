import type { MetadataRoute } from "next";
import { getBloggerNewsPosts, getBloggerPosts, getBloggerResourcePosts } from "@/lib/blogger";
import { latestUpdate } from "@/lib/insightArticles";
import type { NormalizedBloggerPost } from "@/types/blogger";

const INSIGHTS_URL = "https://adwatertech.com/insights";

function lastModified(post: NormalizedBloggerPost) {
  return latestUpdate(post.displayTitle, post.updated || post.published) || undefined;
}

function newestDate(posts: NormalizedBloggerPost[]) {
  const dates = posts.map(lastModified).filter((date): date is string => Boolean(date));
  return dates.sort((a, b) => new Date(b).getTime() - new Date(a).getTime())[0];
}

function sectionEntries(section: string, posts: NormalizedBloggerPost[]): MetadataRoute.Sitemap {
  return [
    { url: `${INSIGHTS_URL}/${section}/`, lastModified: newestDate(posts) },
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
    { url: `${INSIGHTS_URL}/`, lastModified: newestDate([...journal, ...resources, ...news]) },
    ...sectionEntries("journal", journal),
    ...sectionEntries("resources", resources),
    ...sectionEntries("news", news)
  ];
}
