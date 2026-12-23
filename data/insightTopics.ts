import { getInsightSummary } from "@/data/insightSummaries";

/** Topics on the Insights page. Each pattern is tested against an article's topic and keywords. */
export const insightTopics: { title: string; pattern: RegExp }[] = [
  { title: "Data Centers and AI Water", pattern: /data center|AI water/i },
  { title: "Semiconductor and Ultrapure Water", pattern: /semiconductor|ultrapure/i },
  { title: "Mining and Critical Minerals", pattern: /\bmin(?:e|ing)\b|lithium|tungsten|tailings/i },
  { title: "Desalination and Brine", pattern: /desalination/i },
  { title: "Wastewater and Phosphorus", pattern: /phosphorus|village wastewater|decentralized wastewater|sewage/i },
  { title: "Central Asia and the Caspian", pattern: /Central Asia|Caspian|Kazakhstan|Azerbaijan|Aral Sea/i }
];

const COLLECTION = /^#\d+~\d+|Table of Contents|Summary|Master/i;

/** Single articles that match a topic; collections and personal series are left out. */
export function matchesTopic(displayTitle: string, pattern: RegExp) {
  const seo = getInsightSummary(displayTitle);
  return Boolean(
    seo && !seo.personalView && !COLLECTION.test(displayTitle) && pattern.test([seo.topic, ...seo.keywords].join(" | "))
  );
}
