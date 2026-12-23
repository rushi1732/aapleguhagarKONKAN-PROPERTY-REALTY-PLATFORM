import type { FaqItem } from "./seo";
import type { PropertyFilterParams } from "./types";

export interface SeoLandingConfig {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  heroImage: string;
  heroAlt: string;
  filter: PropertyFilterParams;
  sections: Array<{ heading: string; body: string }>;
  faqs: FaqItem[];
  relatedLinks: Array<{ label: string; href: string }>;
}

export const SEO_LANDING_PAGES: Record<string, SeoLandingConfig> = {
  "guhagar-property-for-sale": {
    path: "/guhagar-property-for-sale",
    title: "Guhagar Property for Sale | Land, Orchards & Bungalows",
    description:
      "Explore Guhagar property for sale including agricultural land, Alphonso mango orchards, bungalows, and coastal properties across Ratnagiri.",
    eyebrow: "Guhagar Real Estate",
    h1: "Guhagar Property for Sale",
    intro:
      "Discover verified-first listings and local buying, selling, and resale consultancy across Guhagar town, Asgoli, Velneshwar, Hedavi, and Anjanvel.",
    heroImage: "/images/hero-guhagar-coast.jpg",
    heroAlt: "Aerial view of Guhagar coast and coconut palm groves in Maharashtra",
    filter: { taluka: "Guhagar" },
    sections: [
      {
        heading: "Why Buyers Choose Guhagar Real Estate",
        body: "Situated along the peaceful Ratnagiri coastline roughly 42 km west of Chiplun on SH-78, Guhagar preserves an uncrowded beach rhythm surrounded by coconut plantations, red-laterite ridges, and village lanes. Buyers looking for farmland, orchards, or coastal residences appreciate its balance of accessibility and calm.",
      },
      {
        heading: "Property Categories We Consult On",
        body: "Aaple Guhagar assists buyers and sellers across agricultural land, mature Alphonso mango orchards, coastal bungalows and villas, sea-facing estates, traditional village houses, road-facing commercial sites, and long-horizon investment acreage.",
      },
    ],
    faqs: [
      {
        question: "How can I schedule a property site visit in Guhagar?",
        answer:
          "Submit an enquiry on any property page or message our consultancy desk on +91 95798 53731. We coordinate daylight site visits across Guhagar and nearby coastal hamlets.",
      },
      {
        question: "Does Aaple Guhagar handle property resale?",
        answer:
          "Yes. Owners can submit resale properties privately through our Sell Your Property page. Owner phone numbers are never shown publicly.",
      },
    ],
    relatedLinks: [
      { label: "Agricultural Land in Guhagar", href: "/agricultural-land-in-guhagar" },
      { label: "Mango Orchard for Sale in Konkan", href: "/mango-orchard-for-sale-konkan" },
      { label: "Bungalows for Sale in Guhagar", href: "/bungalows-for-sale-guhagar" },
      { label: "Guhagar Property Market Guide", href: "/blog/guhagar-property-market-guide" },
    ],
  },
  "agricultural-land-in-guhagar": {
    path: "/agricultural-land-in-guhagar",
    title: "Agricultural Land in Guhagar | Konkan Farm Land",
    description:
      "Browse Konkan agricultural land and farmland in Guhagar taluka with transparent road access, water availability, and independent verification guidance.",
    eyebrow: "Konkan Farm Land",
    h1: "Agricultural Land in Guhagar",
    intro:
      "Explore farmland parcels across red-laterite plateaus and fertile coconut valleys suited to plantations, farming, and long-term land ownership.",
    heroImage: "/images/cat-agricultural-land.jpg",
    heroAlt: "Terraced red laterite agricultural land in Guhagar Konkan at sunrise",
    filter: { category: "agricultural-land" },
    sections: [
      {
        heading: "Understanding Soil & Water Across Guhagar",
        body: "Konkan farmland spans two primary terrains: well-drained laterite ridges ideal for mango and cashew plantations, and lower valley parcels supporting coconut, areca nut, and mixed horticulture. Always verify dry-season water depth before committing.",
      },
      {
        heading: "Documentation & Legal Checks",
        body: "Before acquiring agricultural land in Maharashtra, confirm buyer eligibility and have an independent advocate review the 7/12 extract, 8A summary, mutation history (Ferfar), and physical boundary measurement (Mojni).",
      },
    ],
    faqs: [
      {
        question: "What units are used for farmland in Guhagar?",
        answer:
          "Agricultural land across Ratnagiri and Guhagar is commonly quoted in Guntha or Acre (40 Guntha equals 1 Acre).",
      },
      {
        question: "Do you verify legal title on agricultural land?",
        answer:
          "We share only admin-approved document status notes publicly and coordinate with independent local advocates so buyers complete full due diligence before purchase.",
      },
    ],
    relatedLinks: [
      { label: "Guide to Buying Agricultural Land in Konkan", href: "/blog/guide-to-buying-agricultural-land-in-konkan" },
      { label: "Things to Check Before Buying Land in Guhagar", href: "/blog/things-to-check-before-buying-land-in-guhagar" },
      { label: "Konkan Land for Sale", href: "/konkan-land-for-sale" },
    ],
  },
  "mango-orchard-for-sale-konkan": {
    path: "/mango-orchard-for-sale-konkan",
    title: "Mango Orchard for Sale in Konkan | Alphonso Plantations",
    description:
      "Discover Alphonso (Hapus) mango orchards and mixed plantations across Guhagar, Hedavi, Dapoli, and Ratnagiri district with local guidance.",
    eyebrow: "आंबा बाग · Alphonso Belt",
    h1: "Mango Orchard for Sale in Konkan",
    intro:
      "Evaluate mature Hapus mango orchards and mixed cashew-coconut groves along the coastal laterite belt of Guhagar, Dapoli, and Ratnagiri.",
    heroImage: "/images/cat-mango-orchard.jpg",
    heroAlt: "Alphonso mango orchard with red laterite walkways in Konkan",
    filter: { category: "mango-orchards" },
    sections: [
      {
        heading: "What Shapes Value in a Konkan Mango Orchard",
        body: "Beyond land area, orchard buyers should inspect tree age, grafted variety health, row spacing, wind shelter, water-storage availability in late summer, and practical harvest transport access from village roads.",
      },
      {
        heading: "Seasonal Maintenance Considerations",
        body: "Alphonso yields naturally fluctuate with weather and flowering cycles. Plan for local caretaker coordination, pruning, and soil conditioning rather than relying purely on peak-season estimates.",
      },
    ],
    faqs: [
      {
        question: "Which Konkan areas are best known for mango orchards?",
        answer:
          "Within our service corridor, Guhagar ridges, Hedavi slopes, Dapoli plateaus, and inland Ratnagiri belts are widely recognized for Alphonso mango cultivation.",
      },
      {
        question: "Can outstation buyers inspect orchards before buying?",
        answer:
          "Yes. We arrange accompanied orchard walkthroughs covering access lanes, water sources, and surrounding boundaries.",
      },
    ],
    relatedLinks: [
      { label: "Mango Orchard Ownership in Ratnagiri", href: "/blog/mango-orchard-investment-ratnagiri" },
      { label: "Explore Dapoli Corridor", href: "/locations/dapoli" },
      { label: "Explore Guhagar Corridor", href: "/locations/guhagar" },
    ],
  },
  "bungalows-for-sale-guhagar": {
    path: "/bungalows-for-sale-guhagar",
    title: "Bungalow for Sale in Guhagar | Coastal Villas & Homes",
    description:
      "Explore coastal bungalows, laterite-and-teak villas, and resale family houses across Guhagar, Velneshwar, and Asgoli in Konkan.",
    eyebrow: "Coastal Residences",
    h1: "Bungalows for Sale in Guhagar",
    intro:
      "Browse coastal bungalows, laterite-stone homes, and independent resale residences nestled among palms near Guhagar and Velneshwar.",
    heroImage: "/images/cat-luxury-bungalow.jpg",
    heroAlt: "Laterite stone and Mangalore tile coastal bungalow in Guhagar Konkan",
    filter: { category: "bungalows-villas" },
    sections: [
      {
        heading: "Timeless Konkan Architecture",
        body: "Well-built homes in Guhagar typically rely on dressed red laterite (chira) walls, pitched Mangalore terracotta roofs suited to heavy monsoons, shaded Burma teak verandahs (osari), and generous ventilation.",
      },
      {
        heading: "Resale Residence Checks",
        body: "When assessing an existing bungalow or village house, confirm Grampanchayat house records, sanctioned plans where applicable, roof drainage condition, three-phase electricity availability, and year-round water reliability.",
      },
    ],
    faqs: [
      {
        question: "Are resale bungalows available near Velneshwar and Guhagar beach?",
        answer:
          "Inventory rotates regularly. Browse live published listings above or reach out directly to check current coastal home resales.",
      },
    ],
    relatedLinks: [
      { label: "Explore Velneshwar", href: "/locations/velneshwar" },
      { label: "Explore Asgoli", href: "/locations/asgoli" },
      { label: "Plan a Site Visit in Konkan", href: "/blog/how-to-plan-a-property-site-visit-in-konkan" },
    ],
  },
  "sea-view-land-konkan": {
    path: "/sea-view-land-konkan",
    title: "Sea View Land in Konkan & Guhagar Coast",
    description:
      "Explore elevated sea view land opportunities overlooking the Arabian Sea across Hedavi, Velneshwar, Anjanvel, and coastal Ratnagiri.",
    eyebrow: "Coastal Horizons",
    h1: "Sea View Land in Konkan",
    intro:
      "Discover cliffside plateaus and ocean-facing coastal holdings overlooking the serene coves of Hedavi, Velneshwar, and Anjanvel.",
    heroImage: "/images/cat-sea-view.jpg",
    heroAlt: "Cliffside sea view coastal land overlooking the Arabian Sea in Konkan",
    filter: { seaView: true },
    sections: [
      {
        heading: "Assessing Coastal Orientation & Regulation",
        body: "Genuine sea-view parcels on the Konkan coast command lasting appeal thanks to elevated headlands and unobstructed western sunsets. Buyers should always confirm CRZ classification, setback limits, and wind-exposed maintenance considerations before planning development.",
      },
      {
        heading: "Top Sea-Facing Corridors Near Guhagar",
        body: "Hedavi headlands, the curved bay around Velneshwar, the quiet cove of Asgoli, and Anjanvel's lighthouse bluff overlooking Dabhol creek offer distinct coastal vantage points.",
      },
    ],
    faqs: [
      {
        question: "How far are Hedavi and Velneshwar from Guhagar?",
        answer:
          "Velneshwar sits approximately 18 km south of Guhagar and Hedavi lies roughly 21 km south along the coastal route.",
      },
    ],
    relatedLinks: [
      { label: "Explore Hedavi", href: "/locations/hedavi" },
      { label: "Explore Anjanvel", href: "/locations/anjanvel" },
      { label: "Guhagar Property for Sale", href: "/guhagar-property-for-sale" },
    ],
  },
  "konkan-land-for-sale": {
    path: "/konkan-land-for-sale",
    title: "Konkan Land for Sale | Farmland, Orchards & Coastal Estates",
    description:
      "Compare Konkan land for sale across Guhagar, Hedavi, Velneshwar, Anjanvel, Asgoli, Dapoli, and Chiplun with transparent local consultancy.",
    eyebrow: "Konkan Land Atlas",
    h1: "Konkan Land for Sale",
    intro:
      "From Sahyadri-foothill agricultural estates in Chiplun to mango belts in Dapoli and coastal parcels around Guhagar, explore Konkan land thoughtfully.",
    heroImage: "/images/hero-guhagar-coast.jpg",
    heroAlt: "Sweeping aerial panorama of the Konkan coastline in Maharashtra",
    filter: {},
    sections: [
      {
        heading: "Coastal vs Inland Konkan Corridors",
        body: "Inland corridors like Chiplun offer strong Mumbai–Goa highway and Konkan Railway access, while coastal pockets like Guhagar, Asgoli, Velneshwar, and Hedavi prioritize beach proximity, tranquility, and sea-facing ridges.",
      },
      {
        heading: "Independent Verification Before Acquisition",
        body: "Every parcel deserves careful on-site inspection, legal title review by an independent advocate, and clarity around water, road frontage, and usable terrain.",
      },
    ],
    faqs: [
      {
        question: "Which towns does Aaple Guhagar cover?",
        answer:
          "We serve Guhagar, Hedavi, Velneshwar, Anjanvel, Asgoli, Chiplun, Dapoli, and surrounding Ratnagiri district corridors.",
      },
    ],
    relatedLinks: [
      { label: "Ratnagiri Property for Sale", href: "/ratnagiri-property-for-sale" },
      { label: "All Properties", href: "/properties" },
      { label: "Konkan Property Guides", href: "/blog" },
    ],
  },
  "ratnagiri-property-for-sale": {
    path: "/ratnagiri-property-for-sale",
    title: "Ratnagiri Property & Agricultural Land for Sale",
    description:
      "Explore Ratnagiri property for sale including agricultural land, Alphonso orchards, coastal homes, and sea view parcels across Konkan.",
    eyebrow: "Ratnagiri District",
    h1: "Ratnagiri Property for Sale",
    intro:
      "Navigate land, orchards, and residential resale opportunities across Ratnagiri district — anchored by our local consultancy office in Guhagar.",
    heroImage: "/images/loc-velneshwar.jpg",
    heroAlt: "Velneshwar crescent coastline in Ratnagiri district Maharashtra",
    filter: { district: "Ratnagiri" },
    sections: [
      {
        heading: "Connectivity Across Ratnagiri District",
        body: "Ratnagiri is connected by the Konkan Railway line (including Chiplun and Ratnagiri stations), NH-66, and scenic coastal state highways linking ferry crossings such as Dabhol–Dhopave toward Dapoli.",
      },
      {
        heading: "Agricultural, Orchard & Coastal Balance",
        body: "Whether seeking productive mango acreage or a quiet coastal family retreat, comparing micro-locations across Guhagar, Dapoli, and Chiplun helps align budget, travel convenience, and long-term goals.",
      },
    ],
    faqs: [
      {
        question: "Where is Aaple Guhagar located?",
        answer:
          "Our consultancy desk operates from Guhagar, District Ratnagiri, Maharashtra, open Monday to Sunday from 9:00 AM to 7:00 PM IST.",
      },
    ],
    relatedLinks: [
      { label: "Explore Ratnagiri Location Page", href: "/locations/ratnagiri" },
      { label: "Explore Chiplun Location Page", href: "/locations/chiplun" },
      { label: "Mango Orchard Guide", href: "/blog/mango-orchard-investment-ratnagiri" },
    ],
  },
};
