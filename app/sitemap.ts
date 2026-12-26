import type { MetadataRoute } from "next";
import { getListedEssays } from "@/lib/essays";
import { SITE_URL } from "@/lib/constants";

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

    // What I build with AI
    { url: `${SITE_URL}/ai`,                          changeFrequency: "monthly", priority: 0.8 },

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

  const essayPages: MetadataRoute.Sitemap = getListedEssays().map((essay) => ({
    url: `${SITE_URL}/writing/${essay.slug}`,
    lastModified: new Date(essay.frontmatter.dateModified ?? essay.frontmatter.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...essayPages];
}
