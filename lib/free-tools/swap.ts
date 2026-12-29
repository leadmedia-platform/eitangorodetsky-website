/**
 * The swap test: could the business next door put this sentence on its own website?
 * Simple rules, all in the browser. When the rules can't tell, the tool asks the owner.
 */

export type Kind = "anyone" | "yours" | "ask" | "must";

interface Stock {
  test: RegExp;
  /** The question that gets a real answer out of the sentence. */
  ask: string;
}

const STOCK: Stock[] = [
  {
    test: /\b(?:over |more than )?(?:\d+\+?|twenty|thirty|ten|fifteen|many) (?:combined )?years(?:['’])?(?: of)?(?: combined| industry)? experience|\byears of (?:combined |industry )?experience|\bdecades of experience|\bexperienced (?:team|professionals|staff|practitioners?|lawyers?|tradespeople)/i,
    ask: "What do you see now that you didn’t see in your first year?",
  },
  {
    test: /\b(?:high|highest|top|superior|premium|best|exceptional|outstanding|unmatched|unparalleled|excellent)[- ](?:quality|standards?|service|care|workmanship|results|experience)\b|\bquality (?:service|workmanship|work|care|results|products?|solutions?|cleaning|you can)\b|\bsecond to none\b|\bexcellence\b|\battention to detail\b/i,
    ask: "What do you do that others skip? Name the thing.",
  },
  {
    test: /\bpassion(?:ate)?\b|\blove what we do\b|\bdedicated (?:team|staff|professionals|to)\b|\b(?:we(?:['’]re| are)|i(?:['’]m| am)) (?:fully |deeply |truly )?committed to\b|\bcommitment to\b|\b(?:take|takes) (?:great )?pride\b|\bpride (?:ourselves|myself)\b/i,
    ask: "What did you do last week that shows it?",
  },
  {
    test: /\btrusted\b|\b(?:can|you['’]ll) trust\b|\breliable\b|\b(?:friendly|professional|qualified)(?:,? (?:and )?(?:friendly|professional|reliable|qualified|experienced|honest))? (?:team|staff|service|cleaners?|tradies|plumbers?|electricians?|manner|advice)\b|\bpeace of mind\b|\bfully (?:insured|licensed|qualified)\b/i,
    ask: "What can people check? A licence number, a review, a photo.",
  },
  {
    test: /\btailor(?:ed|[- ]made)?\b|\bbespoke\b|\bcustomi[sz]ed\b|\bpersonali[sz]ed (?:service|care|approach|solutions?|plan|treatment|attention)\b|\b(?:unique|individual|specific|all (?:of )?your)(?: [\w-]+){0,2} needs\b|\bmeet your needs\b|\bsolutions?\b|\bone[- ]stop shop\b|\b(?:wide|full|complete|broad) range of\b|\bcomprehensive\b|\bfor every (?:budget|occasion|need)\b|\bno job (?:is )?too (?:big|small)\b/i,
    ask: "Think of one client. What did they need, and what did you do?",
  },
  {
    test: /\b(?:customer|client) satisfaction\b|\bsatisfaction (?:is )?guaranteed\b|\b(?:happy|satisfied) (?:customers?|clients?)\b|\b(?:client|patient|customer|person)[- ](?:cent(?:er|re)d|first|focused)\b|\b(?:great|excellent|amazing) customer service\b|\babove and beyond\b|\bextra mile\b|\bputting (?:you|people|clients|patients) first\b|\byou(?:['’]re| are) (?:not )?just a number\b|\bour (?:number one|top) priority\b/i,
    ask: "When did you last do that? Tell it in one sentence.",
  },
  {
    test: /\b(?:relax|rest|rewind|recharge),? (?:and|&|,) (?:unwind|recharge|rejuvenate|relax|restore|reconnect)\b|\b(?:tranquil|serene|idyllic|picturesque|breathtaking|stunning|luxurious|unforgettable|magical)\b|\bnestled\b|\boasis\b|\bhidden gem\b|\bhustle and bustle\b|\bescape (?:the|to|from|your)\b|\bhome away from home\b|\blasting memories\b|\bperfect (?:getaway|escape|setting|retreat)\b|\brejuvenat/i,
    ask: "What do guests tell you when they leave? Use their words.",
  },
  {
    test: /\bsafe(?:,|,? and| &)?(?: [\w-]+,?){0,3}(?: and [\w-]+)? (?:space|environment|place)\b|\bnon[- ]?judg(?:e)?mental\b|\bholistic\b|\b(?:your|the|healing|a|wellness|recovery) journey\b|\bempower\w*\b|\bevidence[- ]based\b|\bcompassionate\b|\bsupportive (?:space|environment|approach)\b|\b(?:best|authentic|true) (?:self|version of yourself)\b|\bcollaborative approach\b/i,
    ask: "What happens in the first ten minutes with you?",
  },
  {
    test: /\bresults[- ]driven\b|\b(?:proven|strong|excellent) track record\b|\bexpert(?:s|ise)?\b|\b(?:leading|premier|number one|no\. ?1)\b(?! to)|\b(?:industry|market)[- ]leading\b|\btrusted advis[eo]rs?\b|\bbest (?:possible )?(?:outcome|result)s?\b|\bfull[- ]service\b/i,
    ask: "Which job do you do most, and how does it usually go?",
  },
  {
    test: /\bwelcome to (?:our|my|the)\b|\b(?:contact|call|get in touch with) us (?:today|now)\b|\b(?:get in touch|call|book|enquire) today\b|\blook no further\b|\bhere to help\b|\b(?:don['’]t|do not) hesitate\b|\bfree,? no[- ]obligation\b|\bwe look forward to\b/i,
    ask: "What happens after they call? Who answers, and when?",
  },
  {
    test: /\baffordable\b|\bcompetitive (?:price|pricing|rate)s?\b|\bgreat value\b|\bvalue for money\b|\bbest prices?\b|\breasonable (?:price|rate)s?\b/i,
    ask: "Say a price, or say what it depends on.",
  },
  {
    test: /\bfamily[- ](?:owned|run|operated)\b|\blocally owned\b|\bfamily business\b/i,
    ask: "Whose family? Say the name, and who picks up the phone.",
  },
  {
    test: /\binnovative\b|\bcutting[- ]edge\b|\bstate[- ]of[- ]the[- ]art\b|\bworld[- ]class\b|\bseamless(?:ly)?\b|\belevate\b|\bunlock\b|\btransformative\b|\bsynerg\w+\b|\bleverag\w+\b|\bdiscover the\b|\bnext level\b|\brevolutioni[sz]\w+\b/i,
    ask: "What is it, in words you’d say to a neighbour?",
  },
];

/** Lines that have to be there. The test leaves them alone. */
const MUST =
  /\bA\.?B\.?N\b|\bA\.?C\.?N\b|\blicen[cs]e (?:no|number|#)|\blic(?:\.| no)\b|\bAHPRA\b|\bregistration (?:no|number)|\bliability limited\b|©|\ball rights reserved\b|\bprivacy policy\b|\bterms (?:and|&) conditions\b|\blifeline\b|\bin (?:an )?emergency\b|\bin crisis\b|\bcall (?:000|911|999|112)\b|\bnot a substitute for\b|\bgeneral (?:advice|information) only\b|\btraditional (?:owners|custodians)\b/i;

const NOT_NAMES = new Set(
  "I I’m I'm I’ve I've I’ll I'll I’d I'd We Our You Your The A An And Or But If In On At For To Of With By From As It Is This That Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February March April May June July August September October November December Australia Australian Australia’s Google Facebook Instagram WhatsApp SMS OK CEO TV AI SEO GST FAQ PDF US UK NDIS Medicare CBT EMDR ACT DBT Dr Mr Mrs Ms".split(
    " ",
  ),
);

export interface Line {
  id: number;
  text: string;
  kind: Kind;
  /** The worn phrase, as it was written. */
  phrase?: string;
  ask?: string;
}

const ABBR = /\b(?:Dr|Mr|Mrs|Ms|St|Rd|Ave|No|Pty|Ltd|Co|Inc|vs|e\.g|i\.e|etc|approx|Prof|Lic)\.$/i;

/** Sentences, one by one. Menus, buttons and other scraps are left out. */
export function sentences(text: string): string[] {
  const plain = text
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/?(?:p|div|li|h\d|br|section)[^>]*>/gi, "\n")
    .replace(/<[a-z/][^>]*>/gi, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/[ \t\u00a0]+/g, " ");
  const out: string[] = [];
  for (const row of plain.split(/\n+/)) {
    let start = 0;
    const end = /[.!?]+[”"’')]*(?=\s+[^\p{Ll}\s]|\s*$)/gu;
    let hit: RegExpExecArray | null;
    const push = (piece: string) => {
      const clean = piece.trim().replace(/^[•*\-–—|>\s]+/, "");
      if ((clean.match(/[\p{L}\p{N}]+/gu) ?? []).length >= 4) out.push(clean);
    };
    while ((hit = end.exec(row))) {
      const stop = hit.index + hit[0].length;
      if (ABBR.test(row.slice(start, stop))) continue;
      push(row.slice(start, stop));
      start = stop;
    }
    push(row.slice(start));
  }
  return out;
}

/** How much in the sentence only this business could know: numbers, names, a real voice, a moment. */
function detail(sentence: string): number {
  let score = 0;
  const bare = sentence
    .replace(/\b(?:\d+\+?) (?:combined )?years(?:['’])?(?: of)?(?: \w+)? experience/gi, "")
    .replace(/\b24[/-]7\b|\b100 ?%|\b24 hours?\b|\b365(?: days)?\b|\b[\d,]+\+? (?:happy|satisfied) \w+|\bnumber 1\b|\bno\.? ?1\b|\b#1\b/gi, "");
  if (/\d/.test(bare)) score += 2;
  if (/[“"][^”"]{8,}[”"]/.test(sentence)) score += 2;
  const words = sentence.split(/\s+/);
  const capped = words.filter((w) => /^[“"(]?\p{Lu}/u.test(w)).length;
  if (capped / words.length < 0.6) {
    const names = words.slice(1).filter((w, i) => {
      const clean = w.replace(/^[“"(]+|[.,!?:;)”"]+$/g, "");
      return /^\p{Lu}\p{Ll}/u.test(clean) && !NOT_NAMES.has(clean) && !/[.!?:]$/.test(words[i]);
    });
    if (names.length) score += 1;
  }
  if (
    /\b(?:last (?:week|month|year|summer|winter|spring|night)|when i was|when my|years ago|one (?:day|morning|night)|the first time|my (?:mum|mother|dad|father|wife|husband|daughter|son|grandfather|grandmother|dog)|i grew up|i used to|i started|i was|i once|we started)\b/i.test(
      sentence,
    )
  )
    score += 1;
  if (/\b(?:i don['’]t|we don['’]t|i won['’]t|we won['’]t|i never|we never|not for you|not right for)\b/i.test(sentence)) score += 1;
  return score;
}

export function judge(sentence: string): Omit<Line, "id" | "text"> {
  if (MUST.test(sentence)) return { kind: "must" };
  const stock = STOCK.map((s) => ({ hit: sentence.match(s.test), ask: s.ask })).find((s) => s.hit);
  const score = detail(sentence);
  if (stock?.hit) {
    const found = { phrase: stock.hit[0].trim(), ask: stock.ask };
    return { kind: score >= 2 ? "ask" : "anyone", ...found };
  }
  return { kind: score >= 2 ? "yours" : "ask" };
}

export function swapTest(text: string): Line[] {
  const seen = new Set<string>();
  return sentences(text)
    .filter((s) => {
      const key = s.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((s, id) => ({ id, text: s, ...judge(s) }));
}

const norm = (s: string) => s.toLowerCase().replace(/’/g, "'").match(/[\p{L}\p{N}']+/gu) ?? [];
const SMALL = new Set(
  "a an the and or of to in on at for with by from as is are be we our you your i my it this that all can will have has us not do so if".split(" "),
);

/** Runs of words that are on both websites, longest first. */
export function shared(mine: string, theirs: string): string[] {
  const other = ` ${norm(theirs).join(" ")} `;
  const found: string[] = [];
  for (const sentence of sentences(mine)) {
    const words = norm(sentence);
    let i = 0;
    while (i < words.length) {
      let n = 0;
      while (i + n < words.length && other.includes(` ${words.slice(i, i + n + 1).join(" ")} `)) n++;
      const run = words.slice(i, i + n);
      if (n >= 3 && run.filter((w) => !SMALL.has(w)).length >= 2) {
        found.push(run.join(" "));
        i += n;
      } else i++;
    }
  }
  return [...new Set(found)]
    .filter((a, _, all) => !all.some((b) => b !== a && b.includes(a)))
    .sort((a, b) => b.length - a.length)
    .slice(0, 8);
}

/** The rules only know English. */
export const looksEnglish = (text: string) => {
  const words = norm(text);
  return words.length === 0 || words.filter((w) => SMALL.has(w)).length / words.length > 0.12;
};
