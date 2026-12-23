import { getInsightSummary } from "@/data/insightSummaries";
import { solutionPages, type SolutionSlug } from "@/data/solutionPages";

const MAX_LINKS = 2;

/** Ordered from most to least specific; each pattern is tested against the topic and keywords. */
const rules: [SolutionSlug, RegExp][] = [
  ["pool-spa", /\bpool\b|\bspa\b/i],
  ["desalination", /desalination|\bbrine\b/i],
  ["tap-water", /drinking water|tap water|PFAS|Baku water supply/i],
  ["sewage-treatment", /village wastewater|sewage|phosphorus|decentralized wastewater|wastewater strategy/i],
  ["industrial-wastewater", /industrial wastewater|industrial water|mine water|mine tailings|mining|tailings|produced water|oil sludge|battery|gigafactory|vinasse|metal recovery|recycling wastewater|leachate|semiconductor wastewater|flotation|FOG/i],
  ["water-reuse", /water reuse|data center|cooling water|ultrapure|semiconductor|smart city|closed-loop water|material recovery/i]
];

export type RelatedSolution = { href: string; title: string; summary: string };

const ecmTechnology: RelatedSolution = {
  href: "/ecm-technology/",
  title: "ECM Technology",
  summary: "Electrocoagulation and ceramic membrane filtration, the core technology behind AWT water treatment systems."
};

/** Solution pages related to an article. Personal, non-commercial series get none. */
export function getRelatedSolutions(displayTitle: string): RelatedSolution[] {
  const seo = getInsightSummary(displayTitle);
  if (!seo || seo.personalView) {
    return [];
  }

  const text = [seo.topic, ...seo.keywords].join(" | ");
  const technology = /electrocoagulation|\bECM\b/i.test(text) ? [ecmTechnology] : [];
  const solutions = rules
    .filter(([, pattern]) => pattern.test(text))
    .flatMap(([slug]) => {
      const page = solutionPages.find((solution) => solution.slug === slug);
      return page ? [{ href: `/solutions/${slug}/`, title: page.title, summary: page.summary }] : [];
    });

  return [...solutions.slice(0, MAX_LINKS - technology.length), ...technology];
}
