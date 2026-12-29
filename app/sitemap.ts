import type { MetadataRoute } from "next";
import { getListedEssays } from "@/lib/essays";
import { getTopics, topicPath } from "@/lib/topics";
import { CASE_STUDIES } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/constants";
import { TRANSLATED_PATHS, languageUrls } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  // No lastModified on static pages: stamping them with the build time told Google
  // every page changed on every deploy, which makes it ignore the dates entirely.
  const staticPages: MetadataRoute.Sitemap = [
    // Core pages
    { url: SITE_URL,                                  changeFrequency: "weekly",  priority: 1.0 },
    { url: `${SITE_URL}/about`,                       changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/career`,                      changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/work-with-me`,                changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/contact`,                     changeFrequency: "monthly", priority: 0.8 },

    // Writing (essays)
    { url: `${SITE_URL}/writing`,                     changeFrequency: "weekly",  priority: 0.9 },

    // Building (capability showcase)
    { url: `${SITE_URL}/building`,                    changeFrequency: "monthly", priority: 0.8 },

    // The 90 days, week by week
    { url: `${SITE_URL}/90-days`,                     changeFrequency: "monthly", priority: 0.9 },

    // The fixed-price check of a business's AI and automations
    { url: `${SITE_URL}/ai-check`,                    changeFrequency: "monthly", priority: 0.9 },

    // What I build with AI
    { url: `${SITE_URL}/ai`,                          changeFrequency: "monthly", priority: 0.8 },

    // Free tools and the study behind them
    { url: `${SITE_URL}/free-tools`,                  changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/free-tools/what-do-you-own`,  changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/free-tools/call-the-plumber`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/free-tools/phone-is-ringing`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/free-tools/swap-test`,        changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/why-clients-leave`,           changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/who-chatgpt-recommends`,      changeFrequency: "monthly", priority: 0.9 },

    // Thinking section
    { url: `${SITE_URL}/thinking`,                    changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/thinking/oia`,                changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/thinking/scu`,                changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/thinking/ai`,                 changeFrequency: "monthly", priority: 0.7 },

    // Inner world section
    { url: `${SITE_URL}/inner-world`,                 changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/inner-world/sound-healing`,   changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/inner-world/kabbalah`,        changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/inner-world/freediving`,      changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/inner-world/bodywork`,        changeFrequency: "monthly", priority: 0.5 },

    // Utility
    { url: `${SITE_URL}/privacy`,                     changeFrequency: "yearly",  priority: 0.2 },
    { url: `${SITE_URL}/terms`,                       changeFrequency: "yearly",  priority: 0.2 },
  ];

  const topicPages: MetadataRoute.Sitemap = getTopics().map((topic) => ({
    url: `${SITE_URL}${topicPath(topic)}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const essayPages: MetadataRoute.Sitemap = getListedEssays().map((essay) => ({
    url: `${SITE_URL}/writing/${essay.slug}`,
    lastModified: new Date(essay.frontmatter.dateModified ?? essay.frontmatter.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const caseStudyPages: MetadataRoute.Sitemap = CASE_STUDIES.map(({ website }) => ({
    url: `${SITE_URL}/building/${website.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Pages in both languages point at each other. Hebrew ones take the English page's settings.
  const pathOf = (url: string) => url.slice(SITE_URL.length) || "/";
  const translated = staticPages.filter((page) => TRANSLATED_PATHS.includes(pathOf(page.url)));
  for (const page of translated) page.alternates = { languages: languageUrls(SITE_URL, pathOf(page.url)) };
  const hebrewPages = translated.map((page) => ({ ...page, url: languageUrls(SITE_URL, pathOf(page.url)).he }));

  return [...staticPages, ...hebrewPages, ...caseStudyPages, ...topicPages, ...essayPages];
}
