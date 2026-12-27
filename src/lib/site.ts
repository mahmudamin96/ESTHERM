/** Site-wide settings. Replace the generic social URLs with Estherm's own profiles. */
export const site = {
  name: "Estherm",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "A material revolution that turns failure modes into competitive advantage — through ATSP technology engineered for extreme environments.",
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
    youtube: "https://www.youtube.com/",
  },
};

export const contacts = [
  { title: "Engineering Inquiries", mail: "engineering@atsp.com", tag: "48hr Response" },
  { title: "Partnership Inquiries", mail: "partners@atsp.com", tag: "Selective" },
  { title: "Investor Relations", mail: "investors@atsp.com", tag: "Series A" },
];

export const failureModes = [
  { slug: "thermal", name: "Thermal Failure", code: "FORG", img: "/img/card-thermal.webp" },
  { slug: "mechanical", name: "Mechanical Failure", code: "REVN", img: "/img/card-mechanical.webp" },
  { slug: "chemical", name: "Chemical Failure", code: "NOWE", img: "/img/card-chemical.webp" },
] as const;

/** Set to [] to show the "No open positions right now" state from the design. */
export const jobs = [
  { slug: "senior-polymer-chemist", dept: "Chemist", title: "Senior Polymer Chemist" },
  { slug: "process-engineer", dept: "Production", title: "Process Engineer" },
  { slug: "tribology-specialist", dept: "Engineer", title: "Tribology Specialist" },
];

export type Article = { slug: string; title: string; tag: string; kind: "article" | "case-study"; date: string; img: string };

export const featured = {
  slug: "elevating-precision",
  title: "Elevating Precision: Data-Driven Solutions for Enhanced Performance",
  date: "September 16, 2025",
  img: "/img/news-motor-full.webp",
};

const molding = "High temperature molding compounds now available";
export const articles: Article[] = [
  { slug: "high-temperature-molding-compounds", title: molding, tag: "Molding Compounds", kind: "article", date: "July 31, 2024", img: "/img/home-news-1.webp" },
  { slug: "high-temperature-molding-compounds-2", title: molding, tag: "Molding Compounds", kind: "case-study", date: "July 31, 2024", img: "/img/news-a.webp" },
  { slug: "high-temperature-molding-compounds-3", title: molding, tag: "Molding Compounds", kind: "article", date: "July 31, 2024", img: "/img/news-b.webp" },
  { slug: "latest-high-temperature-molding", title: "Introducing our latest high-temperature molding.", tag: "Molding Compounds", kind: "case-study", date: "July 31, 2024", img: "/img/news-c.webp" },
  { slug: "wear-solutions-for-extreme-environments", title: "Wear solutions for extreme environments", tag: "Plain bearings", kind: "article", date: "July 31, 2024", img: "/img/home-news-2.webp" },
];
