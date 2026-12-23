import type { Metadata } from "next";
import { BloggerJournalList } from "@/components/BloggerJournalList";
import { getInsightSummary } from "@/data/insightSummaries";
import { FALLBACK_ERROR_MESSAGE, getBloggerPosts } from "@/lib/blogger";

export const metadata: Metadata = {
  title: "AWT Journal | Water Treatment & Water Reuse Insights",
  description: "AWT Journal: technical articles on water treatment, water reuse, desalination, ECM technology, and ELYSIAN Pool & Spa water purification.",
  keywords: [
    "AWT Journal",
    "AWT",
    "Advanced Water Technology",
    "water treatment articles",
    "water reuse",
    "desalination",
    "ELYSIAN Pool & Spa"
  ],
  alternates: {
    canonical: "/insights/journal/"
  },
  openGraph: {
    title: "AWT Journal | Water Treatment & Water Reuse Insights",
    description:
      "AWT Journal: technical articles on water treatment, water reuse, desalination, ECM technology, and ELYSIAN Pool & Spa water purification.",
    url: "https://adwatertech.com/insights/journal/",
    images: ["https://adwatertech.com/images/awt_logo.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: "AWT Journal | Water Treatment & Water Reuse Insights",
    description:
      "AWT Journal: technical articles on water treatment, water reuse, desalination, ECM technology, and ELYSIAN Pool & Spa water purification.",
    images: ["https://adwatertech.com/images/awt_logo.png"]
  }
};

export default async function JournalPage() {
  const posts = await getBloggerPosts();
  const listPosts = posts.map(({ id, slug, displayTitle, excerpt, published, labels, thumbnail }) => ({
    id,
    slug,
    displayTitle,
    excerpt: getInsightSummary(displayTitle)?.summary || excerpt,
    published,
    labels,
    thumbnail
  }));

  return (
    <>
      <section className="page-hero insights-list-hero hero-bg-insights">
        <p>Insights</p>
        <h1>Journal</h1>
        <p>Latest technical articles and research from AWT.</p>
      </section>

      <section className="band soft">
        {posts.length === 0 ? (
          <div className="insights-browser">
            <p className="insights-state">{FALLBACK_ERROR_MESSAGE}</p>
          </div>
        ) : (
          <BloggerJournalList posts={listPosts} />
        )}
      </section>
    </>
  );
}
