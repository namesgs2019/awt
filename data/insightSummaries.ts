export type InsightSummary = {
  /** Topic phrase placed first in the page title for search results. */
  topic: string;
  /** Clean title for search results, when the post title has a typo or no descriptive title. */
  title?: string;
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

function perspective(topic: string, summary: string, keywords: string[], title?: string): InsightSummary {
  return { topic, title, summary, keywords: [...keywords, "water treatment", "AWT"] };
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
  "1": perspective(
    "Stagnant Urban Waterways",
    "Stagnant lakes and canals in South Korea, Vietnam, and Hawaii show the same pattern. Why restoring water circulation matters more than treating algae as a symptom.",
    ["urban waterway restoration", "algae bloom", "water circulation", "lake restoration"]
  ),
  "2": perspective(
    "Red Mud Resource Recovery",
    "The KAP red mud pond in Montenegro holds about 10 million tonnes of bauxite residue at pH 12-13. How iron oxide and alumina could be recovered instead of stored as a liability.",
    ["red mud", "bauxite residue", "resource recovery", "Montenegro"]
  ),
  "3": perspective(
    "Mine Tailings and River Sediment Reuse",
    "Mine tailings in South Korea and turbid river sediment in Vietnam hold heavy metals, rare earths, and silica. How treatment cost can become a production input.",
    ["mine tailings", "river sediment", "resource recovery", "ceramic raw material"]
  ),
  "4": perspective(
    "Data Center Cooling Water Reuse in Korea",
    "In South Korea, water quotas limit where data centers can be built. How treated wastewater discharge flowing to the river each day can serve as a data center water source.",
    ["data center water", "data center cooling water", "wastewater reuse", "South Korea"]
  ),
  "5": perspective(
    "Electrocoagulation vs. Chemical Coagulants",
    "Chemical coagulants create a chain of costs: RO fouling, sludge disposal, and concentrate treatment. How electrocoagulation removes the first link in that chain.",
    ["electrocoagulation", "chemical coagulant", "sludge reduction", "RO recovery"]
  ),
  "6": perspective(
    "Water-First City Planning",
    "Most cities design buildings first and water last. How a planned 132-hectare new city in West Africa puts reservoirs and a closed-loop water system at the center of its master plan.",
    ["water-first city planning", "new city water infrastructure", "West Africa", "closed-loop water"]
  ),
  "7": perspective(
    "Aral Sea Water Crisis",
    "The Aral Sea has lost over 90% of its volume, and 35 million people remain in the basin. Why modular water infrastructure matters for a region that cannot wait decades.",
    ["Aral Sea", "Central Asia water crisis", "modular water infrastructure"]
  ),
  "8": perspective(
    "Caspian Sea Decline and Water Reuse",
    "The Caspian Sea is shrinking and five nations around it are turning to desalination. Why water reuse is worth asking about before building new supply.",
    ["Caspian Sea level", "water reuse", "desalination", "Central Asia water"]
  ),
  "9": perspective(
    "Desalination Brine Recovery",
    "For every litre of desalinated water, roughly an equal volume of brine returns to coastal waters. Could brine be the start of a mineral recovery process instead of the end?",
    ["desalination brine", "brine mineral recovery", "Middle East desalination", "circular water economy"]
  ),
  "10": perspective(
    "Safe Drinking Water in India",
    "India loses an estimated 30-33% of urban water to leakage. A two-layer response to unsafe tap water: long-term ECM treatment and immediate point-of-use filtration.",
    ["India drinking water", "tap water safety", "water leakage", "water filtration"]
  ),
  "11": perspective(
    "Data Center Water and Power in Korea",
    "Korea's data center developers have land but lack a confirmed power allocation and an unrationed cooling water source. How treated wastewater can supply data center cooling.",
    ["data center cooling water", "AI data center", "Korea data center", "water reuse"]
  ),
  "12": perspective(
    "Korea Data Center Infrastructure Strategy",
    "In Korea's data center market almost every developer has land, but few have a confirmed water source or power allocation. Why water and power must be planned together.",
    ["Korea data center", "data center infrastructure", "cooling water", "power allocation"]
  ),
  "13": perspective(
    "Malaysia SAF Feedstock and Used Cooking Oil",
    "Malaysia's sustainable aviation fuel (SAF) refining capacity already exceeds its certified feedstock supply. Why used cooking oil and kitchen grease are the missing link.",
    ["sustainable aviation fuel", "SAF feedstock", "used cooking oil", "Malaysia"]
  ),
  "14": perspective(
    "Fats, Oils and Grease (FOG) as SAF Feedstock",
    "Used cooking oil is limited, but fats, oils, and grease (FOG) are generated daily by every kitchen. How FOG can move from a sewage problem to aviation fuel feedstock in Malaysia.",
    ["fats oils and grease", "FOG recovery", "SAF feedstock", "Malaysia wastewater"]
  ),
  "15": perspective(
    "Distributed Water Reuse in Central Asia",
    "Is the scale of each water system right for the geography it serves? How a distributed reuse layer could extend large water infrastructure in Central Asia.",
    ["distributed water reuse", "Central Asia water infrastructure", "decentralized water treatment"]
  ),
  "16": perspective(
    "Smart Distributed Water Infrastructure",
    "AI has changed what distributed water infrastructure can do. How a water operating system connecting distributed treatment nodes could give governments real-time oversight.",
    ["smart water management", "distributed water infrastructure", "AI water treatment", "Central Asia"]
  ),
  "17": perspective(
    "Oil Sludge Treatment and Recovery",
    "About 1 million tonnes of oil sludge are generated each year across Gulf operations. How oil, water, and solids separation can recover value from a hazardous by-product.",
    ["oil sludge treatment", "oil sludge recovery", "Middle East", "oily wastewater"]
  ),
  "18": perspective(
    "Circular Economy for Oil Sludge",
    "The question is no longer how to dispose of oil sludge but what each fraction is worth. A framework built on four axes: carbon, water, energy, and ESG.",
    ["oil sludge", "circular economy", "Middle East", "produced water reinjection"]
  ),
  "19": perspective(
    "Bioethanol Vinasse Wastewater Treatment",
    "A bioethanol plant generates 10-15 liters of high-strength vinasse wastewater for every liter of ethanol. The treatment problem and a reuse approach for Paraguay.",
    ["vinasse treatment", "bioethanol wastewater", "Paraguay", "industrial wastewater treatment"]
  ),
  "20": perspective(
    "Circular Bioethanol in Paraguay",
    "Paraguay has low-cost surplus electricity. How ethanol, biochar, liquid fertilizer, and closed-loop water treatment could be connected in one circular system.",
    ["Paraguay bioethanol", "biochar", "closed-loop water", "circular economy"]
  ),
  "21": perspective(
    "Rice Straw Activated Carbon for Water Filtration",
    "Every November, millions of tonnes of rice straw burn across Punjab and Haryana. How that straw could become a raw material for activated carbon and clean water in India.",
    ["rice straw", "activated carbon", "water filtration", "India"],
    "The Matchstick That Filters the World"
  ),
  "22": perspective(
    "Water and Air Infrastructure for Indian Cities",
    "From water filtration to city-scale air infrastructure: a vision for applying the same circular logic to water and air in Indian cities.",
    ["India clean water", "air quality", "circular economy", "water filtration"]
  ),
  "23": perspective(
    "PFAS in U.S. Drinking Water",
    "PFAS, often called forever chemicals, are now a regulated concern in U.S. drinking water. The PFAS problem and what it asks of water treatment technology.",
    ["PFAS", "PFAS treatment", "drinking water", "United States"]
  ),
  "24": perspective(
    "Ultrapure Water for Korean Factories in the U.S.",
    "Korean companies have committed over $100 billion to U.S. manufacturing. Why those facilities need a reliable supply of ultrapure water, often in water-scarce states.",
    ["ultrapure water", "semiconductor water", "Korean manufacturing USA", "industrial water"],
    "Korea Built the Factory. Now It Needs the Water"
  ),
  "25": perspective(
    "Unmanned Village Wastewater Treatment",
    "Can a remote village's wastewater system run without an operator on site? An unmanned modular system based on electrocoagulation and ceramic membranes, piloted in Yeongwol, Korea.",
    ["village wastewater treatment", "unmanned wastewater system", "modular wastewater treatment", "decentralized sewage treatment"]
  ),
  "26": perspective(
    "Centralized vs. Decentralized Wastewater",
    "The choice between centralized and decentralized wastewater treatment depends on density, geography, and pipe cost. A framework for deciding which system fits.",
    ["decentralized wastewater treatment", "centralized wastewater treatment", "wastewater strategy", "pipe cost"]
  ),
  "27": perspective(
    "Smart City Water Reuse",
    "A smart city needs a water loop designed in from the start. How treatment capacity, phased build-out, and water reuse fit together in a new city of 1.7 million people.",
    ["smart city water", "water reuse", "water infrastructure design", "ECM water treatment"]
  ),
  "28": perspective(
    "Water Reuse for Central Asia's New Cities",
    "Central Asia's new cities are being built where water is scarce. How the Caspian and Aral Sea declines change infrastructure decisions, and why reuse comes first.",
    ["Central Asia water", "smart city water", "Kazakhstan", "water reuse"]
  ),
  "29": perspective(
    "Data Center Cooling Water Treatment",
    "Data center cooling water depends on coagulants and biocides that leave their own problem in the discharge. How electrocoagulation and ceramic membranes could reduce that dependence.",
    ["data center cooling water treatment", "cooling tower water", "chemical-reducing water treatment", "ceramic membrane"]
  ),
  "30": perspective(
    "Data Center Wastewater Discharge",
    "Data centers have spent years optimising the water going in. Why the water coming out is now drawing lawsuits, community opposition, and regulatory attention.",
    ["data center wastewater", "cooling water discharge", "nitrate contamination", "data center water"]
  ),
  "31": perspective(
    "Desalination Brine Mineral Recovery",
    "Desalination plants discard roughly half of their seawater intake as brine. A staged process for recovering magnesium, calcium, salt, and lithium from Middle East brine.",
    ["desalination brine", "brine mineral recovery", "magnesium recovery", "Middle East desalination"],
    "The Other Waste Stream Nobody Is Reading"
  ),
  "32": perspective(
    "Brine and Oil Sludge Circular Economy",
    "The Middle East discards two mineral-dense and carbon-rich waste streams: desalination brine and crude oil sludge. How both could feed one circular loop.",
    ["desalination brine", "oil sludge", "circular economy", "Middle East"],
    "Two Waste Streams. One Circular Loop"
  ),
  "33": perspective(
    "Reusing Closed Gas Stations for Distributed Energy",
    "Korea could close about 8,600 gas stations by 2040. How road-connected, already-permitted sites could host fuel cells, EV charging, and distributed energy.",
    ["gas station redevelopment", "distributed energy", "EV charging", "Korea"],
    "The Gas Station Was Never Just About Gas"
  ),
  "34": perspective(
    "Korea Distributed Energy Policy and Gas Stations",
    "Korea's Distributed Energy Special Act needs sites that are road-connected and locally permitted. Closing gas stations fit that description. Where policy and asset meet.",
    ["Distributed Energy Special Act", "gas station closure", "fuel cell", "Korea energy transition"]
  ),
  "35": perspective(
    "Florida Stormwater Pond Algae Treatment",
    "Florida's stormwater ponds turn green every summer, and algaecide only resets the cycle. Why nutrient loading and stagnant water are the real problem, and how to stop feeding the bloom.",
    ["Florida stormwater pond", "algae bloom treatment", "algaecide alternative", "nutrient removal"]
  ),
  "36": perspective(
    "HOA Pond Management in Florida",
    "Florida's HOAs pay for recurring algaecide treatment in stormwater ponds without a structural fix. What a different pond maintenance contract could look like.",
    ["HOA pond management", "Florida stormwater pond", "pond algae control", "algaecide cost"],
    "100,000 Ponds. Every One of Them an HOA's Monthly Bill"
  ),
  "37": perspective(
    "Ocean Plastic to Hydrogen and Carbon",
    "Over 400 million tonnes of plastic are produced each year, and millions of tonnes enter the ocean. How ocean plastic could be converted into hydrogen and carbon materials.",
    ["ocean plastic", "plastic to hydrogen", "carbon materials", "plastic recycling"],
    "Ocean Plastic as a Precursor"
  ),
  "38": perspective(
    "Thilafushi and Small Island Waste",
    "Thilafushi has absorbed the Maldives' waste for over three decades. How a waste island could become a model of circular waste management for small island states.",
    ["Thilafushi", "Maldives waste", "small island developing states", "leachate treatment"]
  ),
  "39": perspective(
    "Semiconductor and AI Water Demand",
    "A single large semiconductor fab can use 20-38 million liters of water a day. Why water, not only power, is becoming the limit on AI and chip manufacturing growth.",
    ["semiconductor water use", "AI water consumption", "ultrapure water", "fab water demand"],
    "The Next Bottleneck Isn't Power. It's Water"
  ),
  "40": perspective(
    "AI Water Footprint and Water Reuse",
    "Most of AI's added water demand sits upstream of the data center, in power generation and chip fabrication. Why water reuse infrastructure is the lever that scales.",
    ["AI water footprint", "water reuse", "data center water", "semiconductor water"],
    "Water Reuse Is Not an Option"
  ),
  "41": perspective(
    "Ultrapure Water Reuse in Semiconductor Fabs",
    "Semiconductor fabs need ultrapure water at 18.2 megohm-cm. Why purity, not volume, is the real limit on water reuse inside a chip fab.",
    ["ultrapure water", "UPW reuse", "semiconductor fab water", "semiconductor wastewater"]
  ),
  "42": perspective(
    "Semiconductor Water Footprint per Wafer",
    "A chip's carbon footprint is already tracked, and its water footprint may be next. What it means to measure semiconductor water use wafer by wafer.",
    ["semiconductor water footprint", "wafer water use", "water shadow", "ultrapure water"]
  ),
  "43": perspective(
    "Battery Gigafactory Wastewater",
    "Battery gigafactories need ultrapure water and produce metal-bearing wastewater at the same time. The purity and metals problem in battery manufacturing.",
    ["battery manufacturing wastewater", "gigafactory water", "ultrapure water", "metal wastewater"]
  ),
  "44": perspective(
    "Nickel and Cobalt Recovery from Battery Wastewater",
    "Battery precursor wastewater carries nickel, cobalt, and manganese. Why reclaimed water in a battery plant can also be a metals recovery stream.",
    ["nickel recovery", "cobalt recovery", "battery wastewater", "water reuse"]
  ),
  "45": perspective(
    "Phosphorus Discharge Limits and Water Reuse",
    "Korea, the EU, and other economies tightened total phosphorus discharge limits within about 18 months. Why reaching 0.2-0.5 mg/L is a chemistry problem for wastewater plants.",
    ["phosphorus discharge limit", "total phosphorus", "phosphorus removal", "wastewater regulation"]
  ),
  "46": perspective(
    "Wastewater Compliance and Water Reuse",
    "Meeting a discharge limit is where water reuse stops being optional. How AI, semiconductors, batteries, and regulation converge on the same conclusion.",
    ["wastewater compliance", "water reuse", "phosphorus removal", "discharge regulation"]
  ),
  "47": perspective(
    "Direct Lithium Extraction Water Use",
    "Direct lithium extraction removes the evaporation pond, not the water problem. How the constraint moves to freshwater, pretreatment, and process chemistry.",
    ["direct lithium extraction", "DLE water use", "lithium brine", "Lithium Triangle"],
    "Skipping the Pond Doesn't Skip the Water Problem"
  ),
  "48": perspective(
    "Lithium Brine and Water Balance in the Atacama",
    "Where it is unclear how brine and freshwater connect beneath a salt flat, measurement becomes part of the license to operate. Water data and lithium mining in the Salar de Atacama.",
    ["Salar de Atacama", "lithium brine", "water balance", "lithium mining water"]
  ),
  "49": perspective(
    "Lithium from Oilfield Brine",
    "In some U.S. oil and gas basins, lithium-bearing brine is already pumped to the surface. Why pretreatment of produced water, not finding lithium, is the bottleneck.",
    ["oilfield brine lithium", "produced water treatment", "Smackover Formation", "lithium extraction"]
  ),
  "50": perspective(
    "Produced Water Disposal and Reuse",
    "As injection well capacity tightens in the Permian Basin, the value of produced water is being rewritten. When treating it to a higher standard starts to make sense.",
    ["produced water", "Permian Basin", "disposal well", "produced water reuse"]
  ),
  "51": perspective(
    "Tungsten Mining and Water in Central Asia",
    "Kazakhstan is planning a full tungsten production cycle, from mining to refining. Why ore flotation and processing depend on water in a water-stressed region.",
    ["tungsten mining", "Kazakhstan", "mine water treatment", "flotation wastewater"]
  ),
  "52": perspective(
    "Water Rules for Mining in Central Asia",
    "Kazakhstan and Uzbekistan both adopted stricter water rules in 2025. Why a closed water balance may become a permitting advantage for new mines.",
    ["Kazakhstan Water Code", "mining water permit", "closed water balance", "Central Asia mining"]
  ),
  "53": perspective(
    "Acid Mine Drainage Treatment",
    "Acid mine drainage and tailings seepage keep running long after a mine closes. The acidity, sulphate, and metals they carry, and why some of those metals are now in demand.",
    ["acid mine drainage", "abandoned mine water", "tailings seepage", "mine water treatment"]
  ),
  "54": perspective(
    "Metal Recovery from Legacy Mine Water",
    "Tailings standards, closure obligations, and demand for critical metals point the same way: legacy mine water as something to measure, not only to manage.",
    ["legacy mine water", "critical metals recovery", "tailings management", "mine closure"]
  ),
  "55": perspective(
    "Mine Water Disclosure Requirements",
    "Mining standards rarely name a technology; they ask for evidence. What tailings, lender, and EU critical raw material rules imply for mine water measurement and treatment.",
    ["mine water monitoring", "tailings standard", "EU Critical Raw Materials Act", "water disclosure"]
  ),
  "56": perspective(
    "Battery Supply Chain Water Footprint",
    "A battery's water footprint begins at the salar, the oilfield, the mine, or a legacy site. What five sources show about water in the battery supply chain.",
    ["battery water footprint", "battery supply chain", "critical minerals", "water shadow"]
  ),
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
    ["solar panel recycling", "silver recovery", "recycling wastewater", "end-of-life solar panels"],
    "The Silver Comes Out. The Water Stays"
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

const caspianSummaries: Record<string, InsightSummary> = {
  "kazakhstan-1": perspective(
    "Alatau City Water Strategy",
    "Alatau City is a planned city of 1.7 million people north of Almaty, Kazakhstan. Why a site with no existing infrastructure is a chance to design water reuse in from day one.",
    ["Kazakhstan", "Alatau City", "Central Asia water", "water reuse"],
    "A City With No Water History"
  ),
  "kazakhstan-2": perspective(
    "Alatau Data Center Cooling Water",
    "A planned 200 MW data center in Alatau City, Kazakhstan needs more than 4 million litres of cooling water a day. Why water capacity has to be proven before the first tenant.",
    ["Kazakhstan", "Alatau City", "Central Asia water", "water reuse", "data center cooling water"],
    "The Data Center That Can't Turn On Without Water"
  ),
  "kazakhstan-3": perspective(
    "Phased Water Infrastructure in Kazakhstan",
    "A four-phase roadmap for Alatau City scales water treatment from 150,000 to 750,000 tonnes a day by 2050, with a 40% reuse rate held throughout.",
    ["Kazakhstan", "Alatau City", "Central Asia water", "water reuse", "phased water infrastructure"],
    "Building the Water System Before the City Exists"
  ),
  "kazakhstan-4": perspective(
    "Water Recycling Technology for New Cities",
    "How electrocoagulation, ceramic membranes, and RO could be designed into a new city's treatment plants from the start, instead of retrofitting water reuse later.",
    ["Kazakhstan", "Alatau City", "Central Asia water", "water reuse", "electrocoagulation", "ceramic membrane"],
    "Recycled Water Isn't a Backup Plan"
  ),
  "kazakhstan-5": perspective(
    "Water Treatment Pilot for Alatau City",
    "Before Alatau City invests in its first phase, a 500-1,000 tonne a day pilot would test how Ili River basin water behaves: its hardness, its seasons, and its effect on membranes.",
    ["Kazakhstan", "Alatau City", "Central Asia water", "water reuse", "water treatment pilot", "Ili River"],
    "The Window Is Now"
  ),
  "azerbaijan-1": perspective(
    "Azerbaijan Water Scarcity",
    "Azerbaijan is an energy producer that secures only 23% of its freshwater independently. Why Baku and the Absheron Peninsula have no natural freshwater source of their own.",
    ["Azerbaijan", "Absheron Peninsula", "Caspian Sea", "water reuse", "water scarcity", "Baku"],
    "Energy Is Abundant. Water Is Not"
  ),
  "azerbaijan-2": perspective(
    "Baku Water Supply and Reuse",
    "Most of the water delivered to the Absheron Peninsula goes to industry before citizens. Why switching industry to recycled water could free drinking water for Baku.",
    ["Azerbaijan", "Absheron Peninsula", "Caspian Sea", "water reuse", "Baku water supply", "industrial water"],
    "Why More Water Won't Fix This"
  ),
  "azerbaijan-3": perspective(
    "Azerbaijan Water Policy 2024-2040",
    "From a 2023 decree on the Hovsan reuse pilot to the State Programme for 2026-2035: a timeline of Azerbaijan's national water strategy and the place of reuse in it.",
    ["Azerbaijan", "Absheron Peninsula", "Caspian Sea", "water reuse", "Azerbaijan water strategy", "water policy"],
    "The President Is Personally Running Water Policy"
  ),
  "azerbaijan-4": perspective(
    "Hovsan Wastewater Reuse",
    "The Hovsan Wastewater Treatment Plant near Baku discharges more than 160 million cubic metres of treated water a year into the Caspian Sea. How it could supply industry instead.",
    ["Azerbaijan", "Absheron Peninsula", "Caspian Sea", "water reuse", "Hovsan wastewater treatment plant", "industrial water reuse"],
    "500,000 Cubic Metres a Day, Flowing Into the Sea, Unused"
  ),
  "azerbaijan-5": perspective(
    "Electrocoagulation for Wastewater Reuse in Azerbaijan",
    "Conventional polishing of treated wastewater relies on imported chemicals and polymer membranes. The case for electrocoagulation and ceramic membranes in Azerbaijan.",
    ["Azerbaijan", "Absheron Peninsula", "Caspian Sea", "water reuse", "electrocoagulation", "ceramic membrane"],
    "Why Chemicals Aren't the Answer Anymore"
  ),
  "azerbaijan-6": perspective(
    "Hovsan Water Reuse Project Economics",
    "The cost, tariff, and financing assumptions behind a proposed 300,000 cubic metre a day water reuse project at Hovsan, and how reuse compares with desalination.",
    ["Azerbaijan", "Absheron Peninsula", "Caspian Sea", "water reuse", "water reuse economics", "Hovsan"],
    "The Math That Makes This Investable"
  ),
  "kazakhstan-summary": perspective(
    "Water Infrastructure for a New City in Kazakhstan",
    "Summary of the five-part series on Alatau City, Kazakhstan: designing water treatment, data center cooling supply, and water reuse before the city exists.",
    ["Kazakhstan", "Alatau City", "Central Asia water", "water reuse"],
    "Alatau City Water Series Summary"
  ),
  "azerbaijan-summary": perspective(
    "Wastewater Reuse in Azerbaijan",
    "Summary of the six-part series on Azerbaijan: water scarcity on the Absheron Peninsula, national water policy, and reuse of treated wastewater from the Hovsan plant.",
    ["Azerbaijan", "Absheron Peninsula", "Caspian Sea", "water reuse"],
    "Hovsan Water Series Summary"
  )
};

/** Collections, special editions, and other posts, matched by title. */
const otherSummaries: [RegExp, InsightSummary][] = [
  [
    /^#1~10\s*:\s*Master Reference/i,
    perspective(
      "Ten Water Problems, Ten Perspectives",
      "A reference to the first ten AWT Perspective Series articles, from wastewater resource recovery to data center water and desalination brine, across ten geographies.",
      ["water reuse", "resource recovery", "wastewater treatment"],
      "Master Reference #1-10"
    )
  ],
  [
    /^#1~10\s*:\s*Summary/i,
    perspective(
      "Ten Perspectives on Water Problems",
      "Summary of AWT Perspective Series #1 to #10: stagnant waterways, mine tailings, data center water, the Aral and Caspian Seas, desalination, and drinking water in India.",
      ["water reuse", "resource recovery", "wastewater treatment"],
      "AWT Perspective Series #1-10 Summary"
    )
  ],
  [
    /^#1~3\s*:/i,
    perspective(
      "Waterway Restoration and Resource Recovery",
      "Summary of AWT Perspective Series #1 to #3: restoring stagnant urban waterways, recovering resources from red mud, and reusing mine tailings and river sediment.",
      ["water reuse", "resource recovery", "wastewater treatment", "red mud", "mine tailings"],
      "AWT Perspective Series #1-3 Summary"
    )
  ],
  [
    /^#4~6\s*:/i,
    perspective(
      "Data Center Water, Coagulation, and City Planning",
      "Summary of AWT Perspective Series #4 to #6: a water source for Korean data centers, the cost of chemical coagulation, and a new city planned around water.",
      ["data center water", "electrocoagulation", "city water planning", "water reuse"],
      "AWT Perspective Series #4-6 Summary"
    )
  ],
  [
    /Table of Contents #1~10/i,
    perspective(
      "Index of Water Articles",
      "Index of AWT Perspective Series #1 to #10, covering waterway restoration, resource recovery, data center water, desalination, and drinking water.",
      ["water reuse", "resource recovery", "wastewater treatment"],
      "AWT Perspective Series #1-10"
    )
  ],
  [
    /Table of Contents #11~30/i,
    perspective(
      "Index of Water Articles by Country",
      "Index of AWT Perspective Series #11 to #30: water problems in Korea, Malaysia, Central Asia, the Middle East, Paraguay, India, and the USA, plus village, smart city, and data center water.",
      ["water reuse", "resource recovery", "wastewater treatment"],
      "AWT Perspective Series #11-30"
    )
  ],
  [
    /^#11~24\s*:\s*Master Reference/i,
    perspective(
      "Water Problems in Seven Regions",
      "A reference to AWT Perspective Series #11 to #24: paired technology and vision articles on water in Korea, Malaysia, Central Asia, the Middle East, Paraguay, India, and the USA.",
      ["water reuse", "resource recovery", "wastewater treatment"],
      "Master Reference #11-24"
    )
  ],
  [
    /^#11~24\s*:\s*:?\s*Summary/i,
    perspective(
      "Water and Resource Recovery in Seven Countries",
      "Summary of AWT Perspective Series #11 to #24, from data center water in Korea and SAF feedstock in Malaysia to bioethanol wastewater in Paraguay and PFAS in the USA.",
      ["water reuse", "resource recovery", "wastewater treatment", "PFAS"],
      "AWT Perspective Series #11-24 Summary"
    )
  ],
  [
    /^#25~30\s*:/i,
    perspective(
      "Village, Smart City, and Data Center Water",
      "A reference to AWT Perspective Series #25 to #30: how water infrastructure for villages, smart cities, and data centers should be designed and scaled from the start.",
      ["village wastewater", "smart city water", "data center water", "water infrastructure"],
      "Master Reference #25-30"
    )
  ],
  [
    /^#25~38\s*:/i,
    perspective(
      "Water Infrastructure in Seven Domains",
      "A reference to AWT Perspective Series #25 to #38: village wastewater, smart cities, data centers, desalination brine, gas stations, Florida ponds, and ocean plastic.",
      ["water infrastructure", "village wastewater", "desalination brine", "stormwater pond"],
      "Master Reference #25-38"
    )
  ],
  [
    /^#25~46\s*:/i,
    perspective(
      "Water Infrastructure and Reuse Decisions",
      "A reference to AWT Perspective Series #25 to #46: eleven article pairs from village wastewater to semiconductor water, battery wastewater, and phosphorus regulation.",
      ["water infrastructure", "water reuse", "semiconductor water", "phosphorus regulation"],
      "Master Reference #25-46"
    )
  ],
  [
    /^#47~56\b/i,
    perspective(
      "Water in the Battery Mineral Supply Chain",
      "A reference to AWT Perspective Series #47 to #56: the water questions behind lithium brine, oilfield brine, tungsten, legacy mines, and mining disclosure rules.",
      ["lithium brine", "critical minerals", "mine water", "battery supply chain"],
      "Master Reference #47-56"
    )
  ],
  [
    /^AWT Technology Summary/i,
    perspective(
      "Electrocoagulation and Ceramic Membrane (ECM)",
      "An overview of AWT's ECM technology, which combines electrocoagulation and ceramic membrane filtration, and its use in drinking water, wastewater, industrial water, and water reuse.",
      ["ECM water treatment", "electrocoagulation", "ceramic membrane filtration", "water reuse"]
    )
  ],
  [
    /^Special Edition\s*:\s*Integrated Desalination/i,
    perspective(
      "Municipal Wastewater Reuse Process",
      "An integrated treatment train for municipal wastewater reuse that combines electrocoagulation, ceramic membranes, capacitive deionization, reverse osmosis, and electrodeionization.",
      ["integrated desalination", "near-zero discharge", "capacitive deionization", "reverse osmosis"],
      "Integrated Desalination Process"
    )
  ],
  [
    /^Special Edition\s*:\s*In Celebration of Cabo Verde/i,
    perspective(
      "Water Ideas for Maio Island",
      "In celebration of Cabo Verde's World Cup 2026 run: an idea about water for Maio Island, a quiet island with a historic salt trade and rain-fed farms, shared in good faith.",
      ["Cabo Verde", "Maio Island", "island water supply"],
      "Cabo Verde Special Edition"
    )
  ],
  [
    /^AWT Elysian Series/i,
    perspective(
      "Private Pool and Spa Water Purification",
      "ELYSIAN Pool & Spa is an AWT water purification concept for private pools and spas. It combines AOP, electrocoagulation, and ceramic membranes to reduce chemical dosing.",
      ["ELYSIAN Pool & Spa", "private pool water purification", "spa water treatment", "chlorine alternative"],
      "ELYSIAN Pool & Spa"
    )
  ],
  [
    /^Water Quality Data\s*:/i,
    perspective(
      "Treatment Performance Comparison",
      "Water quality data comparing AWT water treatment with conventional treatment.",
      ["water quality data", "conventional water treatment", "ECM water treatment"]
    )
  ],
  [
    /^Advantages of the Integrated Desalination/i,
    perspective(
      "RO Recovery, Sludge, and Cost",
      "Five advantages of an integrated desalination process, including higher RO recovery, electrocoagulation in place of chemical dosing, lower sludge volume, and lower capital cost.",
      ["desalination process", "RO recovery rate", "electrocoagulation", "sludge reduction"],
      "Integrated Desalination Advantages"
    )
  ],
  [
    /^Aquatic Deoxygenation/i,
    perspective(
      "Phosphorus Limits and Planetary Boundaries",
      "Oxygen is falling in lakes, rivers, and coastal waters. How tighter phosphorus limits respond to aquatic deoxygenation, and the chemical and sludge trade-off they may bring.",
      ["aquatic deoxygenation", "planetary boundaries", "phosphorus limits", "chemical sludge"],
      "Aquatic Deoxygenation, the 10th Planetary Boundary"
    )
  ],
  [
    /^The Canal That Wouldn't Die/i,
    perspective(
      "Gowanus Canal Sludge Cleanup",
      "Brooklyn's Gowanus Canal is a Superfund site with 150 years of industrial sediment. A look at its history, its sludge, and how contaminated sediment could become stable material.",
      ["Gowanus Canal", "Superfund cleanup", "contaminated sediment", "sludge treatment"],
      "The Canal That Wouldn't Die"
    )
  ]
];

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

  if (/^Caspian Nexus Series/i.test(displayTitle)) {
    // The country is spelled "Azerbaizan" in one post title.
    const country = /Kazakhstan/i.test(displayTitle) ? "kazakhstan" : "azerbaijan";
    const part = displayTitle.match(/Part (\d)\/\d/i)?.[1] ?? "summary";
    return caspianSummaries[`${country}-${part}`] ?? null;
  }

  const otherMatch = otherSummaries.find(([pattern]) => pattern.test(displayTitle));
  if (otherMatch) {
    return otherMatch[1];
  }

  // Single numbered articles only ("#57 : ..."), not collections such as "#47~56 : ...".
  const perspectiveMatch = displayTitle.match(/^#(\d+)\s*:/);
  return perspectiveMatch ? perspectiveSummaries[perspectiveMatch[1]] ?? null : null;
}
