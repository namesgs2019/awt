import type { Metadata } from "next";
import { getInsightSummary } from "@/data/insightSummaries";
import { latestUpdate } from "@/lib/insightArticles";
import type { NormalizedBloggerPost } from "@/types/blogger";

const SITE_URL = "https://adwatertech.com";
const FALLBACK_IMAGE = `${SITE_URL}/images/awt_logo.png`;

export type InsightSection = "journal" | "resources";

const sectionLabels: Record<InsightSection, string> = {
  journal: "AWT Journal",
  resources: "AWT Resources"
};

function insightUrl(section: InsightSection, slug: string) {
  return `${SITE_URL}/insights/${section}/${slug}/`;
}

/** Removes series prefixes such as "#57 : [Part 1/2 Technology]" from a title. */
function headline(title: string) {
  return title
    .replace(/^Arctic[_\s]Special[_\s]Edition[_\s](?:A-\d{2}|Master[_\s]Cover)\s*:\s*/i, "")
    .replace(/^#\d+(?:~\d+)?\s*:\s*(?:\[[^\]]*\]\s*)?/, "")
    .replace(/\.$/, "")
    .trim();
}

function describe(post: NormalizedBloggerPost, section: InsightSection) {
  return (
    getInsightSummary(post.displayTitle)?.summary ||
    post.excerpt ||
    `${post.displayTitle} - ${sectionLabels[section]}, Advanced Water Technology.`
  );
}

export function buildInsightMetadata(post: NormalizedBloggerPost, section: InsightSection): Metadata {
  const seo = getInsightSummary(post.displayTitle);
  const title = seo
    ? `${seo.topic}: ${seo.title ?? headline(post.displayTitle)} | ${sectionLabels[section]}`
    : `${post.displayTitle} | ${sectionLabels[section]}`;
  const description = describe(post, section);
  const url = insightUrl(section, post.slug);
  const images = [post.thumbnail || FALLBACK_IMAGE];

  return {
    title,
    description,
    ...(seo ? { keywords: seo.keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      images,
      publishedTime: post.published || undefined,
      modifiedTime: latestUpdate(post.displayTitle, post.updated) || undefined
    },
    twitter: { card: "summary_large_image", title, description, images }
  };
}

export function buildInsightJsonLd(post: NormalizedBloggerPost, section: InsightSection) {
  const seo = getInsightSummary(post.displayTitle);
  const url = insightUrl(section, post.slug);
  const organization = { "@id": `${SITE_URL}/#organization` };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: seo ? seo.title ?? headline(post.displayTitle) : post.displayTitle,
    description: describe(post, section),
    url,
    mainEntityOfPage: url,
    image: post.thumbnail || undefined,
    datePublished: post.published || undefined,
    dateModified: latestUpdate(post.displayTitle, post.updated || post.published) || undefined,
    keywords: seo?.keywords.join(", "),
    author: seo?.author ? { "@type": "Person", name: seo.author } : organization,
    publisher: seo?.personalView ? undefined : organization
  };

  return JSON.stringify(jsonLd).replace(/</g, "\\u003c");
}

/** Gives images without alternative text the article title as their alt text. */
export function addImageAlt(html: string, title: string) {
  const alt = title.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    if (/\salt=(["'])\s*[^"'\s]/i.test(tag)) {
      return tag;
    }
    return tag.replace(/\salt=(["'])\s*\1/i, "").replace(/^<img\b/i, () => `<img alt="${alt}"`);
  });
}
