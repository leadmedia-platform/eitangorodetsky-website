import type { Essay } from "./types";

/** How the Writing page sorts essays. An essay that isn't listed goes to the top of "For business owners". */
const GROUPS: { heading: string; slugs: string[] }[] = [
  {
    heading: "For business owners",
    slugs: [
      "website-nobody-calls",
      "write-about-yourself",
      "leave-your-agency",
      "one-number-to-ask-your-agency",
      "ai-copy-of-myself",
      "website-sensing-loop",
      "what-ai-actually-cites",
    ],
  },
  {
    heading: "What didn’t work",
    slugs: ["ai-skills-earn-belts", "built-before-paid", "ai-lessons-off-test"],
  },
];
const FALLBACK = "For business owners";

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
