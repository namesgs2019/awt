import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RelatedSolutions } from "@/components/RelatedSolutions";
import { ShareMenu } from "@/components/ShareMenu";
import { getInsightSummary } from "@/data/insightSummaries";
import { formatBloggerDate, getBloggerResourceBySlug, getBloggerResourcePosts, RESOURCES_FALLBACK_MESSAGE } from "@/lib/blogger";
import { getInsightArticle } from "@/lib/insightArticles";
import { addImageAlt, buildInsightJsonLd, buildInsightMetadata } from "@/lib/insightSeo";

type ResourceDetailPageProps = {
  params: {
    slug: string;
  };
};

const UNAVAILABLE_SLUG = "resources-unavailable";

export async function generateStaticParams() {
  const posts = await getBloggerResourcePosts();
  if (posts.length === 0) {
    return [{ slug: UNAVAILABLE_SLUG }];
  }

  return posts.map((post) => ({
    slug: post.slug
  }));
}

export async function generateMetadata({ params }: ResourceDetailPageProps): Promise<Metadata> {
  const post = await getBloggerResourceBySlug(params.slug);

  if (!post) {
    return {
      title: "Resources | AWT Insights"
    };
  }

  return buildInsightMetadata(post, "resources");
}

export default async function ResourceDetailPage({ params }: ResourceDetailPageProps) {
  const post = await getBloggerResourceBySlug(params.slug);

  if (!post) {
    if (params.slug === UNAVAILABLE_SLUG) {
      return (
        <>
          <section className="page-hero insights-list-hero hero-bg-insights">
            <p>Insights</p>
            <h1>Resources</h1>
            <p>Technical materials and useful resources from AWT.</p>
          </section>

          <section className="band soft">
            <article className="blogger-detail">
              <p className="insights-state">{RESOURCES_FALLBACK_MESSAGE}</p>
              <div className="blogger-detail-footer">
                <Link href="/insights/resources">Back to Resources</Link>
              </div>
            </article>
          </section>
        </>
      );
    }

    notFound();
  }

  const summary = getInsightSummary(post.displayTitle)?.summary;
  const article = getInsightArticle(post.displayTitle);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: buildInsightJsonLd(post, "resources") }}
      />
      <section className="page-hero insights-list-hero hero-bg-insights">
        <p>Insights</p>
        <div className="page-hero-title">Resources</div>
        <p>Technical materials and useful resources from AWT.</p>
      </section>

      <section className="band soft">
        <article className="blogger-detail">
          <div className="blogger-detail-meta">
            <span>{formatBloggerDate(post.published)}</span>
            <span>Resource</span>
          </div>

          <div className="blogger-title-row">
            <h1 className="blogger-detail-title">{post.displayTitle}</h1>
            <ShareMenu title={post.displayTitle} />
          </div>

          {summary ? <p className="blogger-detail-summary">{summary}</p> : null}

          <div
            className="blogger-content"
            dangerouslySetInnerHTML={{ __html: addImageAlt(post.content, post.displayTitle) }}
          />

          {article ? (
            <div className="blogger-content insight-article" dangerouslySetInnerHTML={{ __html: article.html }} />
          ) : null}

          {post.downloadLinks.length > 0 ? (
            <div className="resource-downloads">
              <h3>Downloads</h3>
              <div className="resource-download-list">
                {post.downloadLinks.map((link, index) => (
                  <a href={link} target="_blank" rel="noreferrer" key={link}>
                    Download{post.downloadLinks.length > 1 ? ` ${index + 1}` : ""}
                  </a>
                ))}
              </div>
            </div>
          ) : null}

          <RelatedSolutions displayTitle={post.displayTitle} />

          <div className="blogger-detail-footer">
            <Link href="/insights/resources">Back to Resources</Link>
            {post.originalUrl ? (
              <a href={post.originalUrl} target="_blank" rel="noreferrer">
                View original Blogger post
              </a>
            ) : null}
          </div>
        </article>
      </section>
    </>
  );
}
