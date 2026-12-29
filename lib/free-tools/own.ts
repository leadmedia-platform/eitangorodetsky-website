/** What do you own? Seven things a business should hold itself, and the email that asks for the missing ones. */

export type Answer = "yes" | "no" | "unsure" | "none";

export interface Thing {
  id: string;
  name: string;
  question: string;
  why: string;
  check: string;
  /** Only where a business may simply not have the thing. */
  none?: string;
  /** The line in the email, for each answer that needs one. */
  no: string;
  unsure: string;
  /** What to do if nobody helps. */
  stuck: string;
  link?: { href: string; label: string };
}

export const THINGS: Thing[] = [
  {
    id: "domain",
    name: "Your website address",
    question: "Is your website address registered in your name?",
    why: "It’s the most important one. You can build a new website in weeks, but you can’t rebuild the address.",
    check:
      "If it ends in .au, look it up on whois.auda.org.au. Next to “Registrant” you should see you or your business. For other addresses, look for the yearly bill. If it doesn’t come to you, the address may be in someone else’s name.",
    no: "Domain: please put it in our name, and tell me which company it’s registered with and how I log in.",
    unsure: "Domain: whose name is it registered in, and with which company? If it isn’t ours, please change it to our name.",
    stuck: "For a .au address, the rules say it has to be in your name and not the developer’s. You can ask for a correction.",
    link: { href: "https://www.auda.org.au/blog/changes-third-party-use-au-domain-names", label: "Read the .au rule" },
  },
  {
    id: "website",
    name: "Your website",
    question: "Can you log in to your website and change anything?",
    why: "If it sits on their hosting, it can go offline when you stop paying them.",
    check: "You should be able to change a page, and add another person, without asking anyone. If you never got a login, the answer is no.",
    no: "Website: please give me an admin login, tell me where it’s hosted, and send me a full copy.",
    unsure: "Website: do I have an admin login? If not, please make me one. Please also tell me where it’s hosted, and send me a full copy.",
    stuck: "Save the words and the photos from every page now. If it’s built on a system that only they have, that may be all you can take.",
  },
  {
    id: "maps",
    name: "Your profile on Google Maps",
    question: "Are you the owner of your profile on Google Maps?",
    why: "Your reviews are there. A manager can change almost everything, but only an owner can add and remove people.",
    check: "Open your Business Profile on Google. Go to the settings, then “People and access”. Next to your name it should say owner, best of all primary owner.",
    none: "We’re not on Google Maps",
    no: "Google Business Profile: please add me as an owner now, and make me the primary owner once Google allows it, after seven days.",
    unsure: "Google Business Profile: who is the primary owner? If it isn’t me, please add me as an owner now, and make me the primary owner after seven days.",
    stuck: "Ask Google for it. The owner gets an email and has three days to answer. After that you may be able to claim it.",
    link: { href: "https://support.google.com/business/answer/4566671", label: "Ask Google for ownership" },
  },
  {
    id: "ads",
    name: "Your Google Ads account",
    question: "Can you open your Google Ads account yourself?",
    why: "It holds the history of what worked and what didn’t. If you start from zero, you pay to learn it again.",
    check: "Go to ads.google.com and sign in with your own email. You should see your ads and what they cost. A report they send you doesn’t count.",
    none: "We don’t run Google ads",
    no: "Google Ads: please send me the customer ID, and add me as an admin on the account.",
    unsure: "Google Ads: do we have our own account? If we do, please send me the customer ID and add me as an admin.",
    stuck: "Google’s own rules say they have to give you the customer ID when you ask. With it, you can talk to Google yourself.",
    link: { href: "https://support.google.com/adspolicy/answer/16489093", label: "Read Google’s rule" },
  },
  {
    id: "numbers",
    name: "Your visitor numbers",
    question: "Can you see who visits your website, without asking them?",
    why: "Google Analytics shows how many people come. Google Search Console shows what they searched for.",
    check: "Sign in to Google Analytics and Google Search Console with your own email. If you’ve never opened them, the answer is no.",
    no: "Google Analytics and Search Console: please make me an administrator in the first and an owner in the second.",
    unsure: "Google Analytics and Search Console: do we have them? If we do, please make me an administrator in the first and an owner in the second.",
    stuck: "If you have the website or its address, you can prove to Google that it’s yours and get into Search Console without them. In Analytics you may have to start again.",
    link: { href: "https://support.google.com/webmasters/answer/7687615", label: "How owners work in Search Console" },
  },
  {
    id: "phone",
    name: "Your phone number",
    question: "If you left tomorrow, would the phone number on your website still be yours?",
    why: "Some agencies put their own number there to count the calls. It rings at your place, but it’s theirs.",
    check: "Compare the number on your website, and on Google Maps, with the one on your phone bill. If it’s different and you don’t pay for it, it may be theirs.",
    no: "Phone number: can we take over the number on the website? If not, please put our own number back.",
    unsure: "Phone number: who owns the number on the website? If it’s yours, can we take it over?",
    stuck: "Put your own number back on the website, on Google Maps and everywhere else before your last day with them.",
  },
  {
    id: "content",
    name: "Your photos, videos and words",
    question: "Do you have it in writing that the photos, videos and words are yours?",
    why: "Paying for something doesn’t always mean that you own it.",
    check: "Look in the contract for “copyright” or “intellectual property”. If you made all of it yourself, the answer is yes.",
    no: "Photos, videos and text: please confirm in writing that everything you made for us belongs to us, and send me the original files.",
    unsure: "Photos, videos and text: does our contract say that they belong to us? If not, please confirm it in writing. Please also send me the original files.",
    stuck: "In Australia, a contractor owns what they create, unless the contract says something else. If it’s worth a lot to you, ask a lawyer.",
    link: { href: "https://creativeworkplaces.gov.au/contracts-and-payment/intellectual-property-ip", label: "Read the government’s page" },
  },
];

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** The first Friday that is at least a week away. */
export function byWhen(today: Date): string {
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7);
  d.setDate(d.getDate() + ((5 - d.getDay() + 7) % 7));
  return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

export const SUBJECT = "Our logins and accounts";

export function writeEmail(answers: Answer[], who: { them: string; me: string; email: string }, today: Date): string {
  const lines = THINGS.flatMap((t, i) => (answers[i] === "no" ? [t.no] : answers[i] === "unsure" ? [t.unsure] : []));
  const list = lines.length > 1 ? lines.map((l, i) => `${i + 1}. ${l}`) : lines;
  const [them, me, email] = [who.them, who.me, who.email].map((s) => s.trim());
  return [
    them ? `Hi ${them},` : "Hi,",
    `I’m putting our accounts in order. Can you help me with ${lines.length > 1 ? "these" : "this"}?`,
    ...list,
    email && `Please use this email for the logins: ${email}`,
    `Can you do it by ${byWhen(today)}? If something can’t be done, tell me what and why.`,
    me ? `Thank you,\n${me}` : "Thank you",
  ]
    .filter(Boolean)
    .join("\n\n");
}
