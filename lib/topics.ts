import type { PictureName } from "./lights/scenes";
import { getListedEssays } from "./essays";
import type { Essay } from "./types";

interface Topic {
  /** Its address: /writing/topic/<id>. */
  id: string;
  name: string;
  line: string;
  picture: PictureName;
  /** Its essays in reading order, the main one first. */
  slugs: string[];
}

export interface TopicWithEssays extends Topic {
  essays: Essay[];
}

/**
 * The topics of the Writing section, in the order they show.
 * A topic without a listed essay stays off the site until it has one.
 */
const TOPICS: Topic[] = [
  {
    id: "your-website",
    name: "Your website and your words",
    line: "Why people look and don’t call, and what to say about yourself.",
    picture: "phone",
    slugs: ["website-nobody-calls", "write-about-yourself", "ashamed-to-call", "could-be-any-hotel", "what-a-website-costs"],
  },
  {
    id: "clients-you-want",
    name: "The clients you want",
    line: "How to get more of the jobs you like.",
    picture: "talk",
    slugs: ["weekly-contracts", "hate-selling"],
  },
  {
    id: "ads-and-leads",
    name: "Ads and leads",
    line: "What they cost, and when they’re worth it.",
    picture: "tags",
    slugs: ["cheap-leads"],
  },
  {
    id: "what-a-client-costs",
    name: "What a client costs",
    line: "How to work out what you really pay for each one.",
    picture: "coins",
    slugs: ["what-a-client-costs"],
  },
  {
    id: "your-agency",
    name: "You and your agency",
    line: "What to ask them, and what to check before you leave.",
    picture: "key",
    slugs: ["one-number-to-ask-your-agency", "leave-your-agency"],
  },
  {
    id: "found-on-google-and-ai",
    name: "Found on Google and by AI",
    line: "Where AI gets its answers, and how I know what to fix on a website.",
    picture: "glass",
    slugs: ["what-ai-actually-cites", "website-sensing-loop"],
  },
  {
    id: "ai-in-your-business",
    name: "AI in your business",
    line: "What I tried, and what didn’t work.",
    picture: "belt",
    slugs: ["ai-copy-of-myself", "built-before-paid", "ai-lessons-off-test", "ai-skills-earn-belts"],
  },
];

/** The topics that have something to read. Stops the build if a listed essay has no topic. */
export function getTopics(): TopicWithEssays[] {
  const essays = getListedEssays();
  const missing = essays.filter((essay) => !TOPICS.some((topic) => topic.slugs.includes(essay.slug)));
  if (missing.length > 0) {
    throw new Error(`Add to a topic in lib/topics.ts: ${missing.map((essay) => essay.slug).join(", ")}`);
  }
  return TOPICS.map((topic) => ({
    ...topic,
    essays: topic.slugs.flatMap((slug) => essays.find((essay) => essay.slug === slug) ?? []),
  })).filter((topic) => topic.essays.length > 0);
}

export function topicPath(topic: Topic): string {
  return `/writing/topic/${topic.id}`;
}
