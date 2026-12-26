import type { Essay } from "./types";

/** How the Writing page sorts essays. An essay that isn't listed goes to the top of "How I build". */
const GROUPS: { heading: string; slugs: string[] }[] = [
  {
    heading: "For business owners",
    slugs: [
      "ai-copy-of-myself",
      "website-sensing-loop",
      "what-ai-actually-cites",
      "five-engines-dont-agree",
      "where-ai-moves-roi",
    ],
  },
  {
    heading: "What didn’t work",
    slugs: ["built-before-paid", "ai-lessons-off-test", "self-improving-agent-skills", "rules-belong-in-the-setup"],
  },
  {
    heading: "How I build",
    slugs: [
      "one-file-424-pages-website-build",
      "ephemeral-vs-living-artifacts",
      "open-build-memory",
      "ai-native-marketing-operation",
      "ai-content-systems-vs-production-lines",
      "architecture-over-headcount",
      "ai-governance-blast-radius",
    ],
  },
  {
    heading: "Getting found",
    slugs: [
      "ai-seo-strategy-2026",
      "answer-engine-optimisation-explained",
      "llms-txt-what-it-is-and-why-it-matters",
      "affiliate-toplists-on-trial",
    ],
  },
];
const FALLBACK = "How I build";

export function groupEssays(essays: Essay[]): { heading: string; essays: Essay[] }[] {
  const listed = new Set(GROUPS.flatMap((g) => g.slugs));
  const unlisted = essays.filter((e) => !listed.has(e.slug));
  return GROUPS.map(({ heading, slugs }) => ({
    heading,
    essays: [
      ...(heading === FALLBACK ? unlisted : []),
      ...slugs.flatMap((slug) => essays.find((e) => e.slug === slug) ?? []),
    ],
  }));
}
