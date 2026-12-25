// Contact-form spam check. Pure and dependency-free so it can be tested with
// `npm run test:contact`.
//
// The rule is "flag, never lose":
//   spam    → no email, but the message is kept in contact_flagged for review
//   suspect → still emailed, with [Possible spam] in the subject
//   ok      → emailed as normal
//
// "spam" is reserved for patterns seen in the real spam (Aug–Dec 2026) that a
// genuine sender would not produce. Anything a real person might do, such as
// leaving only a phone number, is "suspect" at most. When unsure, use "suspect".

export type SpamVerdict = "ok" | "suspect" | "spam";

export interface ContactInput {
  name: string;
  email: string;
  message: string;
  /** Hidden field. People never see it; form-filling bots complete it. */
  honeypot?: string;
  /** True when the request did not come from a page on this site. */
  offSite?: boolean;
}

export interface SpamResult {
  verdict: SpamVerdict;
  reasons: string[];
}

/** Senders seen only in contact-form spam to this site. */
const SPAM_DOMAINS = ["jmailservice.com", "decentgears.com"];

/** Reserved or no-reply domains: nobody could receive a reply there. */
const UNREACHABLE_DOMAINS = ["example.com", "example.org", "example.net", "noreply.com"];

const PITCH_PATTERNS: RegExp[] = [
  /\bcontact[- ]?forms?\b[^.]{0,80}\b(submissions?|blast|marketing|leads?|websites?)\b/i,
  /\b(submit|send|deliver)\b[^.]{0,60}\bto (thousands|millions)\b/i,
  /\b(guest posts?|backlinks?|domain authority)\b[^.]{0,80}\b(price|offer|sale|sell|buy|cheap|packages?)\b/i,
  /\b(replica|knock-?off) (watch|bag|shoe|good|handbag)/i,
  /\bunsubscribe\b/i,
];

function domainOf(email: string): string {
  return email.slice(email.lastIndexOf("@") + 1).toLowerCase();
}

function matchesDomain(domain: string, list: string[]): boolean {
  return list.some((d) => domain === d || domain.endsWith(`.${d}`));
}

/** Gmail ignores dots, so bots add many to make one inbox look like several. */
function isDotStuffedGmail(email: string): boolean {
  const domain = domainOf(email);
  if (domain !== "gmail.com" && domain !== "googlemail.com") return false;
  const local = email.slice(0, email.lastIndexOf("@")).split("+")[0];
  return (local.match(/\./g) ?? []).length >= 3;
}

/** A message with digits but no letters in any script, e.g. "8135550142". */
function isNumberOnly(message: string): boolean {
  return /\d/.test(message) && !/\p{L}/u.test(message);
}

export function classifyContact(input: ContactInput): SpamResult {
  const hard: string[] = [];
  const soft: string[] = [];
  const domain = domainOf(input.email);

  if (input.honeypot?.trim()) hard.push("hidden-field-filled");
  if (matchesDomain(domain, SPAM_DOMAINS)) hard.push("known-spam-sender");
  if (matchesDomain(domain, UNREACHABLE_DOMAINS)) hard.push("unreachable-sender");

  const numberOnly = isNumberOnly(input.message);
  const dotStuffed = isDotStuffedGmail(input.email);

  if (numberOnly) soft.push("number-only-message");
  if (dotStuffed) soft.push("dot-stuffed-gmail");
  if (input.offSite) soft.push("not-sent-from-site");
  if ((input.message.match(/https?:\/\//gi) ?? []).length >= 3) soft.push("many-links");
  if (PITCH_PATTERNS.some((p) => p.test(input.message))) soft.push("sales-pitch");

  // A bare number is only spam alongside a second sign that a bot sent it.
  if (numberOnly && (dotStuffed || input.offSite)) hard.push("number-only-from-bot");

  if (hard.length > 0) return { verdict: "spam", reasons: [...hard, ...soft] };
  if (soft.length > 0) return { verdict: "suspect", reasons: soft };
  return { verdict: "ok", reasons: [] };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
