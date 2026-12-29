/** Numbers and words for "Call the plumber". No screen code here. */

/** Seconds until the water reaches the top, if nothing goes wrong. */
export const FULL = 120;
/** A wrong tap costs this many seconds of water. */
export const SPLASH = 4;
/** One of the Australian numbers set aside for stories, so nobody real is called. */
export const NUMBER = "0491 570 006";

export const DEPTHS = [
  { from: 0, words: "a wet floor", over: "The floor is wet." },
  { from: 0.18, words: "water over my ankles", over: "It’s over your ankles." },
  { from: 0.36, words: "water up to my knees", over: "It’s up to your knees." },
  { from: 0.55, words: "water up to my waist", over: "It’s up to your waist." },
  { from: 0.75, words: "water up to my chin", over: "It’s up to your chin." },
];
export const depth = (level: number) => DEPTHS.filter((d) => level >= d.from).at(-1) ?? DEPTHS[0];

export const level = (seconds: number, wrong: number) => Math.min(1, Math.max(0, (seconds + wrong * SPLASH) / FULL));

export const clock = (seconds: number) => {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

export const say = (seconds: number) => {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rest = s % 60;
  const mins = m ? `${m} ${m === 1 ? "minute" : "minutes"}` : "";
  const secs = rest || !m ? `${rest} ${rest === 1 ? "second" : "seconds"}` : "";
  return [mins, secs].filter(Boolean).join(" and ");
};

/** A friend's time from the link (?t=72). Anything odd is ignored. */
export function friend(raw: string | null): number | null {
  if (!raw || !/^\d{1,3}$/.test(raw)) return null;
  const n = Number(raw);
  return n >= 5 && n < FULL ? n : null;
}

export type Tile = { id: string; pipe: boolean; wrong: string };
export const TILES: Tile[] = [
  { id: "elbow", pipe: true, wrong: "" },
  { id: "snake", pipe: false, wrong: "That’s a snake." },
  { id: "straight", pipe: true, wrong: "" },
  { id: "pasta", pipe: false, wrong: "That’s macaroni." },
  { id: "tee", pipe: true, wrong: "" },
  { id: "flute", pipe: false, wrong: "That’s a flute." },
];

/** What went wrong, in the order people meet it, and what to do on a real website. */
export const LESSONS = [
  ["The box about cookies", "Make it small, and put it where it doesn’t cover your number."],
  ["10% off your next flood", "Nobody joins a mailing list in the first second. Take the pop-up away."],
  ["A form that wants your fax number", "Ask for a name, a number and what happened. You can ask the rest on the phone."],
  ["The number at the very bottom", "Put it at the top of every page, and make it one you can tap."],
  ["A message that sends you back to the website", "Say when you’ll call back, and then do it."],
] as const;
