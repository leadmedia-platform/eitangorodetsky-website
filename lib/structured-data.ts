import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "./constants";
import type { EssayFrontmatter, EssaySource, Question } from "./types";

/** Stable entity ids so schemas reference one canonical Person/Org (not duplicates). */
export const PERSON_ID = `${SITE_URL}/#person`;
export const ORG_ID = `${SITE_URL}/#organization`;

const PERSON_SAME_AS = [
  "https://linkedin.com/in/socialeitan",
  "https://x.com/ETHian82",
  "https://instagram.com/eitangorodetsky",
  "https://eitangorodetsky.substack.com",
  "https://github.com/eitangorodetsky",
];

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE_NAME,
    jobTitle: "Website builder and marketer",
    description:
      "Builds websites and runs marketing for small businesses, with AI handling the execution. 15 years of marketing: local businesses, then online gaming (Head of SEO at Catena Media, Director of Acquisition at Betsson Group with a team of 120, Chief Product Officer at Speed Media Group, Director of Performance Marketing at TonyBet), now small businesses again.",
    url: SITE_URL,
    mainEntityOfPage: SITE_URL,
    hasOccupation: [
      {
        "@type": "Occupation",
        name: "Website builder and marketer",
        occupationLocation: { "@type": "Country", name: "Australia" },
      },
      { "@type": "Occupation", name: "Chief Product Officer" },
      { "@type": "Occupation", name: "Director of Performance Marketing" },
      { "@type": "Occupation", name: "Director of Acquisition & Digital Performance" },
      { "@type": "Occupation", name: "Head of SEO" },
    ],
    alumniOf: [
      { "@type": "Organization", name: "888 Holdings" },
      { "@type": "Organization", name: "Catena Media" },
      { "@type": "Organization", name: "Betsson Group" },
      { "@type": "Organization", name: "Speed Media Group" },
      { "@type": "Organization", name: "TonyBet" },
    ],
    worksFor: { "@id": ORG_ID },
    knowsAbout: [
      "Website design",
      "Small business marketing",
      "Local search",
      "Google Ads",
      "Meta ads",
      "AI-native operations",
      "Marketing operations",
      "Operational intelligence",
      "AI governance",
      "Margin recovery",
      "Organisational design",
      "Generative AI in marketing",
      "Marketing technology",
      "Operations Intelligence Architecture",
      "AI-native maturity ladder",
      "The compounding test",
      "Autonomous ingestion, gated promotion",
      "iGaming",
      "Performance marketing",
    ],
    sameAs: PERSON_SAME_AS,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Central Coast",
      addressRegion: "NSW",
      addressCountry: "AU",
    },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Websites and marketing for small businesses, built and run by Eitan Gorodetsky.",
    founder: { "@id": PERSON_ID },
    sameAs: PERSON_SAME_AS,
  };
}

/** The picture used when a page has none of its own. */
const DEFAULT_IMAGE = `${SITE_URL}/opengraph-image.png`;

/** Sources as Article.citation. */
function citations(sources?: EssaySource[]) {
  if (!sources?.length) return {};
  return {
    citation: sources.map((s) => ({
      "@type": "CreativeWork",
      name: s.name,
      ...(s.url ? { url: s.url } : {}),
      ...(s.date ? { datePublished: s.date } : {}),
    })),
  };
}

/** A case study of one website. */
export function getCaseStudySchema(page: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  /** Full address of a picture of the website. */
  image?: string;
  about: { name: string; url: string };
  sources?: EssaySource[];
  wordCount?: number;
}) {
  const url = `${SITE_URL}${page.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": url,
    headline: page.headline,
    description: page.description,
    image: page.image ?? DEFAULT_IMAGE,
    inLanguage: "en-AU",
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORG_ID },
    datePublished: page.datePublished,
    dateModified: page.dateModified ?? page.datePublished,
    url,
    mainEntityOfPage: url,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@type": "WebSite", name: page.about.name, url: page.about.url },
    ...(page.wordCount ? { wordCount: page.wordCount } : {}),
    ...citations(page.sources),
  };
}

export function getEssayArticleSchema(
  slug: string,
  frontmatter: EssayFrontmatter,
  { wordCount, section }: { wordCount?: number; section?: string } = {}
) {
  const url = `${SITE_URL}/writing/${slug}`;
  const keywords = [
    ...(frontmatter.keywords ?? []),
    frontmatter.framework,
  ].filter(Boolean) as string[];

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": url,
    headline: frontmatter.title,
    image: DEFAULT_IMAGE,
    description: frontmatter.excerpt,
    inLanguage: "en-AU",
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORG_ID },
    datePublished: frontmatter.date,
    dateModified: frontmatter.dateModified ?? frontmatter.date,
    url,
    mainEntityOfPage: url,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    ...(keywords.length ? { keywords } : {}),
    ...(section ? { articleSection: section } : {}),
    ...(wordCount ? { wordCount } : {}),
    // Named framework as a DefinedTerm so AI systems can resolve the concept to its author.
    ...(frontmatter.framework
      ? {
          about: {
            "@type": "DefinedTerm",
            name: frontmatter.framework,
            inDefinedTermSet: {
              "@type": "DefinedTermSet",
              name: "Eitan Gorodetsky — operating frameworks",
              url: `${SITE_URL}/thinking`,
            },
          },
        }
      : {}),
    // Speakable: the first paragraph, which holds the short answer.
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".essay-words > p:first-of-type"],
    },
    ...citations(frontmatter.sources),
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@id": PERSON_ID },
  };
}

// ProfilePage for /about — lets LLMs resolve "Eitan Gorodetsky" as an entity.
export function getProfilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: getPersonSchema(),
  };
}

export function getFAQPageSchema(items: Question[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.question,
      acceptedAnswer: { "@type": "Answer", text: it.answer },
    })),
  };
}

// One Service node per offering (with an Offer when a price is given).
export function getServiceSchema(
  services: { title: string; description: string; investment?: string }[]
) {
  return services.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.description,
    provider: { "@id": PERSON_ID },
    areaServed: "Worldwide",
    ...(s.investment
      ? { offers: { "@type": "Offer", description: s.investment, priceCurrency: "AUD" } }
      : {}),
  }));
}

/**
 * Speaker page — Person with speaker-specific knowsAbout and past performer roles.
 * Follows the same PERSON_ID anchor so crawlers merge it with the global Person node.
 */
export function getSpeakerPageSchema() {
  const pageUrl = `${SITE_URL}/speaking`;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${pageUrl}#page`,
    url: pageUrl,
    mainEntity: {
      ...getPersonSchema(),
      knowsAbout: [
        "AI-native marketing operations",
        "AI governance",
        "Generative engine optimisation",
        "Answer engine optimisation",
        "AI-native maturity ladder",
        "Architecture over headcount",
        "Blast-radius governance",
        "Marketing operations",
        "Performance marketing",
        "iGaming",
        "Organisational design",
      ],
      performerIn: [
        {
          "@type": "Event",
          name: "SIGMA Gaming Summit",
          description: "Industry panels on digital acquisition and operational intelligence.",
        },
        {
          "@type": "Event",
          name: "MARE BALTICUM Gaming Summit",
          description: "Industry panels on digital acquisition and operational intelligence.",
        },
      ],
    },
  };
}

/**
 * Framework pages (OIA, SCU, AI) as named, citable concepts.
 * DefinedTerm + CreativeWork so frontier LLMs resolve the framework as an entity
 * authored by Eitan, not just page text.
 */
export function getFrameworkSchema(opts: {
  name: string;
  description: string;
  path: string;
  datePublished?: string;
  termCode?: string;
}) {
  const url = `${SITE_URL}${opts.path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      "@id": `${url}#term`,
      name: opts.name,
      description: opts.description,
      url,
      ...(opts.termCode ? { termCode: opts.termCode } : {}),
      inDefinedTermSet: {
        "@type": "DefinedTermSet",
        name: "Eitan Gorodetsky — operating frameworks",
        url: `${SITE_URL}/thinking`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": `${url}#work`,
      name: opts.name,
      description: opts.description,
      url,
      author: { "@id": PERSON_ID },
      publisher: { "@id": ORG_ID },
      ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    },
  ];
}

/** A free tool that runs in the browser. */
export function getFreeToolSchema(tool: { path: string; name: string; description: string }) {
  const url = `${SITE_URL}${tool.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": url,
    name: tool.name,
    description: tool.description,
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    inLanguage: "en-AU",
    author: { "@id": PERSON_ID },
    offers: { "@type": "Offer", price: "0", priceCurrency: "AUD" },
  };
}

/** Numbers we counted ourselves, with a file anyone can download. */
export function getDatasetSchema(data: { path: string; name: string; description: string; csv: string; datePublished: string }) {
  const url = `${SITE_URL}${data.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${url}#data`,
    name: data.name,
    description: data.description,
    url,
    datePublished: data.datePublished,
    creator: { "@id": PERSON_ID },
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${SITE_URL}${data.csv}` }],
  };
}
