import type { Metadata } from "next";
import { BloggerResourcesList } from "@/components/BloggerResourcesList";
import { getInsightSummary } from "@/data/insightSummaries";
import { getBloggerResourcePosts, RESOURCES_FALLBACK_MESSAGE } from "@/lib/blogger";

export const metadata: Metadata = {
  title: "AWT Resources | Water Treatment & Water Reuse Materials",
  description: "AWT Resources: technical materials on water treatment, water reuse, industrial wastewater, desalination, and data center and semiconductor water.",
  keywords: [
    "AWT Resources",
    "AWT Perspective Series",
    "AWT",
    "Advanced Water Technology",
    "water treatment resources",
    "water reuse",
    "industrial wastewater",
    "data center water",
    "semiconductor water"
  ],
  alternates: {
    canonical: "/insights/resources/"
  },
  openGraph: {
    title: "AWT Resources | Water Treatment & Water Reuse Materials",
    description: "AWT Resources: technical materials on water treatment, water reuse, industrial wastewater, desalination, and data center and semiconductor water.",
    url: "https://adwatertech.com/insights/resources/",
    images: ["https://adwatertech.com/images/awt_logo.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: "AWT Resources | Water Treatment & Water Reuse Materials",
    description: "AWT Resources: technical materials on water treatment, water reuse, industrial wastewater, desalination, and data center and semiconductor water.",
    images: ["https://adwatertech.com/images/awt_logo.png"]
  }
};

export default async function ResourcesPage() {
  const posts = await getBloggerResourcePosts();
  const listPosts = posts.map(({ id, slug, displayTitle, excerpt, published, labels, thumbnail, downloadLinks }) => ({
    id,
    slug,
    displayTitle,
    excerpt: getInsightSummary(displayTitle)?.summary || excerpt,
    published,
    labels,
    thumbnail,
    downloadLinks
  }));

  return (
    <>
      <section className="page-hero insights-list-hero hero-bg-insights">
        <p>Insights</p>
        <h1>Resources</h1>
        <p>Technical materials and useful resources from AWT.</p>
      </section>

      <section className="band soft">
        {posts.length === 0 ? (
          <div className="insights-browser">
            <p className="insights-state">{RESOURCES_FALLBACK_MESSAGE}</p>
          </div>
        ) : (
          <BloggerResourcesList posts={listPosts} />
        )}
      </section>
    </>
  );
}
