import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "@/components/SectionTitle";
import { getInsightSummary } from "@/data/insightSummaries";
import { insightTopics, matchesTopic } from "@/data/insightTopics";
import { formatBloggerDate, getBloggerNewsPosts, getBloggerPosts, getBloggerResourcePosts } from "@/lib/blogger";
import type { NormalizedBloggerPost } from "@/types/blogger";

export const metadata: Metadata = {
  title: "Water Treatment Insights: Journal, Resources & News | AWT",
  description: "AWT articles on water treatment and reuse: data center and semiconductor water, mining, desalination, phosphorus, and Central Asia, plus AWT news.",
  alternates: {
    canonical: "/insights/"
  },
  openGraph: {
    title: "Water Treatment Insights: Journal, Resources & News | AWT",
    description:
      "AWT articles on water treatment and reuse: data center and semiconductor water, mining, desalination, phosphorus, and Central Asia, plus AWT news.",
    url: "https://adwatertech.com/insights/",
    images: ["https://adwatertech.com/images/awt_logo.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Water Treatment Insights: Journal, Resources & News | AWT",
    description:
      "AWT articles on water treatment and reuse: data center and semiconductor water, mining, desalination, phosphorus, and Central Asia, plus AWT news.",
    images: ["https://adwatertech.com/images/awt_logo.png"]
  }
};

const LATEST_COUNT = 3;
const TOPIC_COUNT = 4;

type Section = "journal" | "resources" | "news";

const sections: { key: Section; title: string; description: string }[] = [
  { key: "journal", title: "Journal", description: "Technical articles and special editions." },
  { key: "resources", title: "Resources", description: "AWT Perspective Series, Caspian Nexus Series, and reference documents." },
  { key: "news", title: "News", description: "Announcements and project updates." }
];

function articleHref(section: Section, post: NormalizedBloggerPost) {
  return `/insights/${section}/${post.slug}/`;
}

export default async function InsightsPage() {
  const [journal, resources, news] = await Promise.all([
    getBloggerPosts(),
    getBloggerResourcePosts(),
    getBloggerNewsPosts()
  ]);
  const posts: Record<Section, NormalizedBloggerPost[]> = { journal, resources, news };
  const articles = [
    ...journal.map((post) => ({ post, section: "journal" as const })),
    ...resources.map((post) => ({ post, section: "resources" as const }))
  ];
  const topics = insightTopics
    .map(({ title, pattern }) => ({
      title,
      links: articles.filter(({ post }) => matchesTopic(post.displayTitle, pattern)).slice(0, TOPIC_COUNT)
    }))
    .filter(({ links }) => links.length > 0);

  return (
    <>
      <section className="page-hero insights-list-hero hero-bg-insights">
        <p>AWT</p>
        <h1>Insights</h1>
        <p>Articles, reference documents, and news on water treatment, water reuse, and resource recovery.</p>
      </section>

      <section className="band soft">
        <div className="insights-hub-grid">
          {sections.map(({ key, title, description }) => (
            <article className="data-card insights-hub-card" key={key}>
              <h2>{title}</h2>
              <p>{description}</p>
              <ul>
                {posts[key].slice(0, LATEST_COUNT).map((post) => (
                  <li key={post.id}>
                    <Link href={articleHref(key, post)}>{post.displayTitle}</Link>
                    <span>{formatBloggerDate(post.published)}</span>
                  </li>
                ))}
              </ul>
              <Link className="insights-hub-all" href={`/insights/${key}/`}>
                View all {title}
              </Link>
            </article>
          ))}
        </div>
      </section>

      {topics.length > 0 ? (
        <section className="band">
          <SectionTitle title="Browse by topic" />
          <div className="insights-hub-grid">
            {topics.map(({ title, links }) => (
              <article className="data-card insights-hub-card" key={title}>
                <h3>{title}</h3>
                <ul>
                  {links.map(({ post, section }) => (
                    <li key={post.id}>
                      <Link href={articleHref(section, post)}>{getInsightSummary(post.displayTitle)?.topic}</Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
