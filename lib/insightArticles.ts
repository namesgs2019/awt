import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ARTICLE_DIR = join(process.cwd(), "content/insight-articles");

/** Date each article text was added or last changed. A text is published only if it is listed here. */
const articleDates: Record<string, string> = {
  "40": "2026-12-23",
  "45": "2026-12-23",
  "49": "2026-12-23",
  "53": "2026-12-23",
  "57": "2026-12-23"
};

export type InsightArticle = { html: string; updated: string };

/** Text version of a numbered post such as "#53 : ...", from content/insight-articles/53.html. */
export function getInsightArticle(displayTitle: string): InsightArticle | null {
  const key = displayTitle.match(/^#(\d+)\s*:/)?.[1];
  const updated = key ? articleDates[key] : undefined;
  if (!key || !updated) {
    return null;
  }

  const file = join(ARTICLE_DIR, `${key}.html`);
  if (!existsSync(file)) {
    throw new Error(`Missing article text: ${file}`);
  }

  const html = readFileSync(file, "utf8")
    .replace(/<table>/g, '<div class="insight-article-table"><table>')
    .replace(/<\/table>/g, "</table></div>");
  return { html, updated };
}

/** The later of the Blogger update and the article text update. */
export function latestUpdate(displayTitle: string, postUpdated?: string) {
  const articleUpdated = getInsightArticle(displayTitle)?.updated;
  if (!articleUpdated || (postUpdated && new Date(postUpdated) >= new Date(articleUpdated))) {
    return postUpdated;
  }
  return articleUpdated;
}
