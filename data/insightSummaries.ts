export type InsightSummary = {
  /** Topic phrase placed first in the page title for search results. */
  topic: string;
  /** Short summary based on the published PDF. Shown on the page and used as the meta description. */
  summary: string;
  keywords: string[];
  author?: string;
  /** Personal, non-commercial series: do not attach company or product keywords. */
  personalView?: boolean;
};

const ARCTIC_AUTHOR = "Lazarus Kim";

function arctic(topic: string, summary: string, keywords: string[]): InsightSummary {
  return {
    topic,
    summary,
    keywords: ["Arctic water", "Arctic Special Edition", "Technology as Diplomacy", ...keywords],
    author: ARCTIC_AUTHOR,
    personalView: true
  };
}

function perspective(topic: string, summary: string, keywords: string[]): InsightSummary {
  return { topic, summary, keywords: [...keywords, "water treatment", "AWT Perspective Series", "AWT"] };
}

const arcticSummaries: Record<string, InsightSummary> = {
  "01": arctic(
    "Arctic Wastewater Gap",
    "Arctic wastewater is not one problem but three: no plant at all, partial treatment, and rules that change at every border. A policy brief on how much Arctic wastewater is treated.",
    ["Arctic wastewater", "wastewater treatment gap", "secondary treatment"]
  ),
  "02": arctic(
    "Cold-Climate Wastewater Treatment",
    "What a trial on wastewater from Kangerlussuaq, Greenland showed about coagulation and UV disinfection in the cold, what it did not show, and a staged way to find out more.",
    ["Greenland wastewater", "cold climate wastewater treatment", "coagulation", "UV disinfection"]
  ),
  "03": arctic(
    "Arctic Drinking Water and Spring Turbidity",
    "Every spring the lakes and rivers behind Arctic water plants turn cloudy and carbon-rich. Why the thaw stresses drinking-water systems in small communities such as those in Nunavut.",
    ["Arctic drinking water", "spring freshet", "turbidity", "Nunavut water"]
  ),
  "04": arctic(
    "Seasonal Water Pretreatment for the Freshet",
    "An idea for a sensor-triggered water pretreatment stage that runs only in the spring freshet, and an honest list of what must be tested before anyone proposes it.",
    ["water pretreatment", "spring freshet", "Cambridge Bay water", "drinking water treatment"]
  ),
  "05": arctic(
    "Polar Code Ship Sewage Rules",
    "The Polar Code sets sewage rules for ships in Arctic waters. The harder question is what small ports can receive ashore. A brief on MARPOL Annex IV, the Polar Code, and port reception.",
    ["Polar Code", "ship sewage", "MARPOL Annex IV", "port reception facilities"]
  ),
  "06": arctic(
    "Ship Sewage Treatment at Small Arctic Ports",
    "Ship sewage reaches small Arctic ports in bursts, in a short season. A modest treatment idea for small ports, and an honest list of what is still unknown.",
    ["ship sewage treatment", "small ports", "cruise ship wastewater", "Greenland ports"]
  ),
  "07": arctic(
    "Greenland Mining and Water",
    "Interest in Greenland's minerals is rising. Every mine there will also be a water project, and the lessons of past mining are already written down.",
    ["Greenland mining", "mine water", "mining pollution", "critical minerals"]
  ),
  "08": arctic(
    "Cold Mine Water Treatment Testing",
    "Cold mine water is not one problem. A short list of what is known about treating Arctic mine drainage and process water, what is not, and what a careful first test looks like.",
    ["mine water treatment", "mine drainage", "process water", "cold climate water treatment"]
  ),
  "09": arctic(
    "Arctic Council Observer Rules",
    "Before any idea about Arctic water goes anywhere, the Arctic Council's own rules say how an observer may take part: observe, contribute to working groups, and go through a sponsor.",
    ["Arctic Council", "Arctic Council observer", "working groups", "Arctic policy"]
  ),
  "10": arctic(
    "Testing Protocol for Arctic Water Technology",
    "How any water technology, for a mine, ship, or village, could be tested in a way that fits the rules and earns trust: six habits for an Arctic water pilot.",
    ["water technology pilot", "pilot testing protocol", "Arctic Council", "evidence-based policy"]
  )
};

const arcticMasterCover = arctic(
  "Arctic Water Policy Briefs",
  "Ten short policy briefs on Arctic water, in five pairs: the wastewater gap, spring thaw, ship and port sewage, mine water, and the rules for taking part. A personal, non-commercial series.",
  ["Arctic wastewater", "Arctic policy", "water policy briefs"]
);

const perspectiveSummaries: Record<string, InsightSummary> = {
  "57": perspective(
    "Battery Recycling Wastewater",
    "Hydrometallurgical battery recycling returns lithium, nickel, cobalt, and manganese from black mass, and it returns a stream of water with them. Where water appears in black mass recycling.",
    ["battery recycling", "black mass", "hydrometallurgy", "battery recycling wastewater"]
  ),
  "58": perspective(
    "Battery Recycling Rules and Water",
    "The EU Batteries Regulation (2023/1542) and Korea's spent-battery law count how much metal comes back. This article asks whether battery recyclers also leave a record of their water.",
    ["EU Batteries Regulation", "spent battery law Korea", "battery recycling", "water footprint"]
  ),
  "59": perspective(
    "Solar Panel Recycling Wastewater",
    "Recovering silver from end-of-life solar panels is a chemistry problem. What the leftover liquor does next is a water problem. Where water appears in solar panel recycling.",
    ["solar panel recycling", "silver recovery", "recycling wastewater", "end-of-life solar panels"]
  ),
  "60": perspective(
    "Solar Panel Silver Recovery Records",
    "What has to be shown before silver recovered from solar panels can be held, sold, and audited like any other metal, and where water records fit in.",
    ["recovered silver", "solar panel recycling", "provenance", "water records"]
  ),
  "61": perspective(
    "Plastic and Textile Recycling Wastewater",
    "Before recycled plastic flake or textile fibre can be sold it is usually washed, and the wash leaves water carrying particles and dissolved contaminants. Where that water goes.",
    ["plastic recycling wastewater", "textile recycling", "wash water treatment", "microplastics"]
  ),
  "62": perspective(
    "Recycled Content Rules and Water",
    "What producer responsibility and recycled-content rules ask for in the EU and Korea, and where a water record could sit beside them for plastic and textile recyclers.",
    ["recycled content", "extended producer responsibility", "plastic recycling", "textile recycling"]
  ),
  "63": perspective(
    "Phosphorus Removal vs. Recovery",
    "Tighter discharge limits push wastewater plants to remove phosphorus. Once it is out of the water, what is it, and can anyone use it? Phosphorus removal compared with recovery.",
    ["phosphorus recovery", "phosphorus removal", "chemical precipitation", "wastewater treatment"]
  ),
  "64": perspective(
    "Phosphorus Recovery from Sewage Sludge",
    "Phosphorus is on the EU list of critical raw materials, and wastewater plants are where much of it passes. What the rules count, and what they leave to the plant.",
    ["phosphorus recovery", "sewage sludge", "critical raw materials", "wastewater treatment"]
  ),
  "65": perspective(
    "Green Finance Taxonomy and Water Data",
    "What sustainable finance taxonomies, use-of-proceeds guidelines, and disclosure standards ask a material recovery line to show, and what has to be measured first.",
    ["green taxonomy", "sustainable finance", "use of proceeds", "water data"]
  ),
  "66": perspective(
    "Water Records in Material Recovery",
    "Batteries, solar panels, plastics and textiles, and phosphorus each have rules that count material. This closing article asks who keeps the water record that ties them together.",
    ["material recovery", "water ledger", "sustainable finance", "recycling wastewater"]
  )
};

const perspectiveVolume5 = perspective(
  "Water in Recycling and Material Recovery",
  "Master reference for AWT Perspective Series #57 to #66: water in battery, solar panel, plastic and textile recycling, phosphorus recovery, and sustainable finance.",
  ["battery recycling", "solar panel recycling", "phosphorus recovery", "recycling wastewater"]
);

export function getInsightSummary(displayTitle: string): InsightSummary | null {
  const arcticMatch = displayTitle.match(/^Arctic[_\s]Special[_\s]Edition[_\s]A-(\d{2})\b/i);
  if (arcticMatch) {
    return arcticSummaries[arcticMatch[1]] ?? null;
  }

  if (/^Arctic[_\s]Special[_\s]Edition[_\s]Master[_\s]Cover\b/i.test(displayTitle)) {
    return arcticMasterCover;
  }

  if (/^#57~66\b/.test(displayTitle)) {
    return perspectiveVolume5;
  }

  // Single numbered articles only ("#57 : ..."), not collections such as "#47~56 : ...".
  const perspectiveMatch = displayTitle.match(/^#(\d+)\s*:/);
  return perspectiveMatch ? perspectiveSummaries[perspectiveMatch[1]] ?? null : null;
}
