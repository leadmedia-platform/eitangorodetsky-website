/** The seven steps of the work. Services, the 90 days and every case study use the same ones. */
export const PROCESS = {
  listen: {
    title: "You talk. I listen.",
    text: "What you do, who your best clients are, and how many leads you get today.",
  },
  research: {
    title: "I do the research.",
    text: "Who your competitors are, what they do, and what people search for.",
  },
  personas: { title: "We build the personas.", text: "How your clients think, and what makes them get in touch." },
  website: { title: "We build the website.", text: "Around the clients you want." },
  people: { title: "We bring people to it.", text: "Ads, videos and content, in the places your clients are." },
  track: { title: "We track it.", text: "Every lead: where it came from, and if it became a client." },
  improve: { title: "We keep improving it.", text: "This is a partnership." },
} as const;

export type ProcessStep = keyof typeof PROCESS;

export const PROCESS_ORDER = Object.keys(PROCESS) as ProcessStep[];
