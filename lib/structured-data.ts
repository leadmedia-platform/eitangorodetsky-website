import type { Metadata } from "next";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "./constants";
import { TRANSLATED_PATHS, languageUrls, type Lang } from "./i18n";
import type { EssayFrontmatter, EssaySource, Question } from "./types";

/** Stable entity ids so schemas reference one canonical Person/Org (not duplicates). */
export const PERSON_ID = `${SITE_URL}/#person`;
export const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const LANGUAGE = { en: "en-AU", he: "he" } as const;

/** Eitan's name in Hebrew letters, as the Hebrew pages write it. */
const NAME_HE = "איתן גורודצקי";

/** The id with the name beside it, for readers that look at one block at a time. */
const PERSON_REF = { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: `${SITE_URL}/about` };
const ORG_REF = { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, url: SITE_URL };

/** Profiles that are Eitan's own, each one checked. Don't add one before it exists. */
const PERSON_SAME_AS = [
  "https://www.linkedin.com/in/socialeitan",
  "https://x.com/ETHian82",
  "https://www.instagram.com/eitangorodetsky",
  "https://github.com/eitangorodetsky",
  "https://www.crunchbase.com/person/eitan-gorodetsky",
];

const ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Central Coast",
  addressRegion: "NSW",
  addressCountry: "AU",
};

/** Where Eitan worked before, with the years on the Career page. */
const PAST_JOBS: { role: string; from: string; to: string; company: { name: string; sameAs?: string } }[] = [
  { role: "Director of Performance Marketing", from: "2023", to: "2024", company: { name: "TonyBet" } },
  { role: "Chief Product Officer", from: "2022", to: "2023", company: { name: "Speed Media Group" } },
  {
    role: "Director of Acquisition",
    from: "2018",
    to: "2022",
    company: { name: "Betsson Group", sameAs: "https://en.wikipedia.org/wiki/Betsson" },
  },
  {
    role: "Head of SEO",
    from: "2016",
    to: "2018",
    company: { name: "Catena Media", sameAs: "https://en.wikipedia.org/wiki/Catena_Media" },
  },
  {
    role: "Senior SEO specialist",
    from: "2014",
    to: "2016",
    company: { name: "888 Holdings", sameAs: "https://en.wikipedia.org/wiki/888_Holdings" },
  },
];

/** Interviews and news about Eitan. Each one was opened and names Eitan with the right job. */
const PRESS: { type: string; name: string; publisher: string; date?: string; url: string }[] = [
  {
    type: "PodcastEpisode",
    name: "The ugly truth about iGaming SEO, PPC and marketing",
    publisher: "iGaming Daily",
    date: "2024-06-05",
    url: "https://igamingdaily.transistor.fm/episodes/ep-276-the-ugly-truth-about-igaming-seo-ppc-and-marketing",
  },
  {
    // A panel on YouTube. Not a VideoObject: Google wants a thumbnail for those, and it isn't our video.
    type: "CreativeWork",
    name: "How to create a sustainable SEO strategy in the ever-changing iGaming environment",
    publisher: "NEXT",
    date: "2022-10-25",
    url: "https://www.youtube.com/watch?v=dn0PIXaumX8",
  },
  {
    type: "NewsArticle",
    name: "Eitan Gorodetsky appointed chief product officer at Speed Media Group",
    publisher: "iGaming Capital",
    date: "2022-03-02",
    url: "https://igamingcapital.mt/eitan-gorodetsky-appointed-chief-product-officer-at-speed-media-group/",
  },
  {
    type: "PodcastEpisode",
    name: "Eitan Gorodetsky - How to set a winning Marketing strategy",
    publisher: "NEXT.io Podcast",
    date: "2021-09-30",
    url: "https://podcasts.apple.com/us/podcast/eitan-gorodetsky-how-to-set-a-winning-marketing-strategy/id1515442333?i=1000537078516",
  },
  {
    type: "Article",
    name: "Is SEO becoming redundant?",
    publisher: "SBC News",
    date: "2021-09-02",
    url: "https://sbcnews.co.uk/gambling-tv/2021/09/02/is-seo-becoming-redundant/",
  },
  {
    type: "Article",
    name: "Is traditional SEO marketing becoming redundant? Experts weigh in",
    publisher: "iGaming Capital",
    date: "2021-07-16",
    url: "https://igamingcapital.mt/is-traditional-seo-marketing-becoming-redundant-experts-weigh-in/",
  },
  {
    type: "NewsArticle",
    name: '"Building a product is like building a house" – Why ‘old school’ SEO still has its place alongside influencer marketing',
    publisher: "SBC News",
    date: "2021-07-16",
    url: "https://sbcnews.co.uk/europe/2021/07/16/building-a-house-old-school-seo-still-has-place-influencer-marketing/",
  },
  {
    type: "Article",
    name: "Three Question Podcast: Eitan Gorodetsky",
    publisher: "Affiverse",
    date: "2019-06-13",
    url: "https://www.affiversemedia.com/three-question-podcast-eitan-gorodetsky/",
  },
  {
    type: "Article",
    name: "Eitan Gorodetsky shares SEO insights ahead of Digital Marketing Forum",
    publisher: "Affiverse",
    date: "2019-03-14",
    url: "https://www.affiversemedia.com/digital-marketing-forum-eitan-gorodetsky/",
  },
  {
    type: "Article",
    name: "EXCLUSIVE INTERVIEW: Mr. Eitan Gorodetsky",
    publisher: "Financevents",
    url: "https://financevents.com/news/exclusive-interview-mr-eitan-gorodetsky-director-of-acquisition-at-betsson-group/",
  },
];

/** Who Eitan is. On every page. */
export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE_NAME,
    givenName: "Eitan",
    familyName: "Gorodetsky",
    alternateName: NAME_HE,
    jobTitle: "Website builder and marketer",
    description:
      "Builds websites and runs marketing for small businesses, with AI handling the execution. 15 years of marketing: local businesses, then online gaming (Head of SEO at Catena Media, Director of Acquisition at Betsson Group with a team of 120, Chief Product Officer at Speed Media Group, Director of Performance Marketing at TonyBet), now small businesses again.",
    url: SITE_URL,
    mainEntityOfPage: `${SITE_URL}/about`,
    image: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/site/eitan-beach.webp`,
      caption: SITE_NAME,
    },
    hasOccupation: {
      "@type": "Occupation",
      name: "Website builder and marketer",
      occupationLocation: { "@type": "Country", name: "Australia" },
    },
    alumniOf: PAST_JOBS.map(({ role, from, to, company }) => ({
      "@type": "OrganizationRole",
      roleName: role,
      startDate: from,
      endDate: to,
      alumniOf: { "@type": "Organization", ...company },
    })),
    worksFor: { "@id": ORG_ID },
    knowsLanguage: ["en", "he"],
    knowsAbout: [
      "Website design",
      "Small business marketing",
      "Local search",
      "Search engine optimisation",
      "Google Ads",
      "Meta ads",
      "Lead tracking",
      "Brand voice",
      "AI in marketing",
      "Being recommended by ChatGPT and other AI",
      "Performance marketing",
      "iGaming",
    ],
    sameAs: PERSON_SAME_AS,
    address: ADDRESS,
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: NAME_HE,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/images/site/logo.png` },
    description: "Websites and marketing for small businesses, built and run by Eitan Gorodetsky.",
    founder: { "@id": PERSON_ID },
    address: ADDRESS,
    areaServed: "Worldwide",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      url: `${SITE_URL}/contact`,
      email: "eitangorodetsky@gmail.com",
      availableLanguage: ["en", "he"],
    },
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
    author: PERSON_REF,
    publisher: ORG_REF,
    datePublished: page.datePublished,
    dateModified: page.dateModified ?? page.datePublished,
    url,
    mainEntityOfPage: url,
    isPartOf: { "@id": WEBSITE_ID },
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
    author: PERSON_REF,
    publisher: ORG_REF,
    datePublished: frontmatter.date,
    dateModified: frontmatter.dateModified ?? frontmatter.date,
    url,
    mainEntityOfPage: url,
    isPartOf: { "@id": WEBSITE_ID },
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
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    alternateName: [NAME_HE, "eitangorodetsky.com"],
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: Object.values(LANGUAGE),
    about: { "@id": PERSON_ID },
    publisher: ORG_REF,
  };
}

/** Something a page lists: an article, a website, a tool. */
export interface ListedItem {
  name: string;
  url: string;
}

export interface PageSchemaOptions {
  /** The page's address, such as /about or /he/about. */
  path: string;
  /** The page's own metadata, so the schema says the same as the title and the description. */
  metadata: Metadata;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "ProfilePage";
  lang?: Lang;
  /** The pages above this one, without Home. */
  parents?: { name: string; path: string }[];
  /** What the page lists, in the order it shows. */
  items?: ListedItem[];
  /** What the page is mainly about, when it has its own schema. */
  mainEntity?: Record<string, unknown>;
}

function pageUrl(path: string) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

function pageTitle(title: Metadata["title"]): string {
  if (typeof title === "string") return title;
  if (title && "absolute" in title && title.absolute) return title.absolute;
  throw new Error("A page needs a title for its schema.");
}

/** The page itself, and where it sits in the site. */
export function getPageSchema({ path, metadata, type = "WebPage", lang = "en", parents = [], items, mainEntity }: PageSchemaOptions) {
  const url = pageUrl(path);
  const name = pageTitle(metadata.title);
  const home = lang === "he" ? "/he" : "/";
  const english = lang === "he" ? path.replace(/^\/he(?=\/|$)/, "") || "/" : path;
  const translated = TRANSLATED_PATHS.includes(english) ? languageUrls(SITE_URL, english) : undefined;

  const page = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    ...(metadata.description ? { description: metadata.description } : {}),
    inLanguage: LANGUAGE[lang],
    isPartOf: { "@id": WEBSITE_ID },
    publisher: ORG_REF,
    ...(path === home ? { about: { "@id": PERSON_ID } } : {}),
    ...(translated
      ? lang === "he"
        ? { translationOfWork: { "@type": type, "@id": `${translated.en}#webpage` } }
        : { workTranslation: { "@type": type, "@id": `${translated.he}#webpage` } }
      : {}),
    ...(items
      ? {
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: items.length,
            itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
          },
        }
      : {}),
    ...(mainEntity ? { mainEntity } : {}),
  };
  if (path === home) return [page];
  return [
    page,
    getBreadcrumbSchema([
      { name: lang === "he" ? "בית" : "Home", url: pageUrl(home) },
      ...parents.map((parent) => ({ name: parent.name, url: pageUrl(parent.path) })),
      { name, url },
    ]),
  ];
}

/** Everything about Eitan, with the interviews. For the About pages. */
export function getFullPersonSchema() {
  return {
    ...getPersonSchema(),
    "@context": undefined,
    subjectOf: PRESS.map(({ type, name, publisher, date, url }) => ({
      "@type": type,
      name,
      url,
      ...(date ? { datePublished: date } : {}),
      ...(type === "PodcastEpisode"
        ? { partOfSeries: { "@type": "PodcastSeries", name: publisher } }
        : { headline: name, publisher: { "@type": "Organization", name: publisher } }),
    })),
  };
}

export function getFAQPageSchema(items: Question[], lang: Lang = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: LANGUAGE[lang],
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.question,
      acceptedAnswer: { "@type": "Answer", text: it.answer },
    })),
  };
}

/** One Service per thing Eitan offers. Prices stay off the site, so they stay out of here too. */
export function getServiceSchema(
  services: { title: string; description: string }[],
  { path, lang = "en" }: { path: string; lang?: Lang }
) {
  return services.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.description,
    url: pageUrl(path),
    provider: ORG_REF,
    areaServed: "Worldwide",
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: pageUrl(lang === "he" ? "/he/contact" : "/contact"),
      availableLanguage: ["en", "he"],
    },
  }));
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
      author: PERSON_REF,
      publisher: ORG_REF,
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
    author: PERSON_REF,
    publisher: ORG_REF,
    offers: { "@type": "Offer", price: "0", priceCurrency: "AUD" },
  };
}

/** Numbers we counted ourselves, with a file anyone can download. */
export function getDatasetSchema(data: { path: string; name: string; description: string; csv: string; datePublished: string; period: string; measured: string[]; method: string }) {
  const url = `${SITE_URL}${data.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${url}#data`,
    name: data.name,
    description: data.description,
    url,
    datePublished: data.datePublished,
    creator: PERSON_REF,
    publisher: ORG_REF,
    inLanguage: "en-AU",
    temporalCoverage: data.period,
    variableMeasured: data.measured,
    measurementTechnique: data.method,
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${SITE_URL}${data.csv}` }],
  };
}
