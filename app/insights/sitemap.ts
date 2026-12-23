import type { MetadataRoute } from "next";
import { getBloggerPosts, getBloggerResourcePosts } from "@/lib/blogger";
import type { NormalizedBloggerPost } from "@/types/blogger";

const INSIGHTS_URL = "https://adwatertech.com/insights";

function toEntries(section: string, posts: NormalizedBloggerPost[]): MetadataRoute.Sitemap {
  return posts.map((post) => ({
    url: `${INSIGHTS_URL}/${section}/${post.slug}/`,
    lastModified: post.updated || post.published || undefined
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [journal, resources] = await Promise.all([getBloggerPosts(), getBloggerResourcePosts()]);

  return [
    { url: `${INSIGHTS_URL}/journal/` },
    { url: `${INSIGHTS_URL}/resources/` },
    ...toEntries("journal", journal),
    ...toEntries("resources", resources)
  ];
}
