/** The numbers behind /why-clients-leave. Counted on 29/12/2026 from public YouTube comments, read twice. */
export interface Reason {
  id: string;
  label: string;
  /** Comments where both readings gave this as the main reason. */
  count: number;
}

export interface Profession {
  id: string;
  /** As in "their therapist". */
  name: string;
  read: number;
  videos: number;
  complaints: number;
  /** The two readings didn't give the same reason. */
  split: number;
  /** How often the two readings gave a comment the same answer, out of 100. */
  agree: number;
  reasons: Reason[];
  finding: string;
  today: string;
}

export const PROFESSIONS: Profession[] = [
  {
    id: "therapist",
    name: "therapist",
    read: 130,
    videos: 30,
    complaints: 92,
    split: 14,
    agree: 84,
    reasons: [
      { id: "judged", label: "Felt judged, told off or brushed aside", count: 26 },
      { id: "progress", label: "Didn’t feel they were getting anywhere", count: 22 },
      { id: "listen", label: "Didn’t listen, or was doing something else", count: 12 },
      { id: "self", label: "Talked about themselves", count: 6 },
      { id: "admin", label: "Late, or didn’t get back to them", count: 6 },
      { id: "line", label: "Crossed a line", count: 5 },
      { id: "money", label: "The price or the bill", count: 1 },
    ],
    finding: "Money was the main reason once in 92. Feeling judged or not listened to was the main reason 38 times.",
    today: "Every few sessions, ask: “Are we working on what you came for?” Then leave room for an answer you may not like.",
  },
  {
    id: "dentist",
    name: "dentist",
    read: 130,
    videos: 25,
    complaints: 66,
    split: 8,
    agree: 90,
    reasons: [
      { id: "unneeded", label: "Thought the treatment wasn’t needed", count: 15 },
      { id: "careless", label: "Careless work, or missed a problem", count: 14 },
      { id: "pain", label: "It hurt, and nobody stopped", count: 11 },
      { id: "explain", label: "Didn’t explain or ask", count: 8 },
      { id: "judged", label: "Felt judged, told off or brushed aside", count: 6 },
      { id: "admin", label: "Couldn’t reach them, or was refused", count: 2 },
      { id: "other", label: "Something else", count: 1 },
      { id: "money", label: "The price or the bill", count: 1 },
    ],
    finding: "The biggest reason wasn’t the price. They didn’t believe they needed the treatment.",
    today: "Show the picture, point to the spot, and say what happens if they wait six months. Then let them think.",
  },
  {
    id: "lawyer",
    name: "lawyer",
    read: 130,
    videos: 52,
    complaints: 59,
    split: 9,
    agree: 85,
    reasons: [
      { id: "work", label: "Didn’t do the work, or wasn’t prepared", count: 15 },
      { id: "silence", label: "Didn’t call back or tell them what’s going on", count: 14 },
      { id: "honest", label: "Lied, or worked against them", count: 9 },
      { id: "money", label: "The price or the bill", count: 8 },
      { id: "judged", label: "Rude, or cut them off", count: 4 },
    ],
    finding: "Silence came up as often as bad work. When nobody calls, people assume that nothing is being done.",
    today: "Choose the client who has waited longest and send one line: “Nothing new yet. I’ll write again on Friday.”",
  },
  {
    id: "builder",
    name: "builder, plumber or electrician",
    read: 105,
    videos: 51,
    complaints: 39,
    split: 5,
    agree: 88,
    reasons: [
      { id: "work", label: "Bad or unfinished work", count: 15 },
      { id: "money", label: "The price or the bill", count: 9 },
      { id: "silence", label: "Didn’t show up, or stopped answering", count: 5 },
      { id: "honest", label: "Lied, cheated or took something", count: 4 },
      { id: "other", label: "Something else", count: 1 },
    ],
    finding: "This is where money matters most. In four of those nine, the bill grew after they said yes.",
    today: "Before you start, write down what isn’t included. When something changes, write the new price before you do the work.",
  },
];

export const TOTAL = {
  gathered: "93,913",
  gatheredVideos: 831,
  matched: "1,334",
  read: PROFESSIONS.reduce((n, p) => n + p.read, 0),
  complaints: PROFESSIONS.reduce((n, p) => n + p.complaints, 0),
  money: PROFESSIONS.reduce((n, p) => n + (p.reasons.find((r) => r.id === "money")?.count ?? 0), 0),
};
