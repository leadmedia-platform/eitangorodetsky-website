import { ACORN_GAME, URGENT_WEBSITES, WEBSITES, type WebsiteCard } from "./clients";
import type { PictureName } from "./lights/scenes";
import type { ProcessStep } from "./process";

interface Words {
  /** Its own shape made of lights, and what it shows. */
  picture: PictureName;
  pictureLabel: string;
  label: string;
  heading: string;
  intro: string;
  /** What the website had to do. */
  need: { heading: string; text: string };
  /** Only the steps that were really done. A step that didn't happen stays out. */
  steps: Partial<Record<ProcessStep, string>>;
  /** The one thing we found that changed the work. */
  finding: { heading: string; text: string };
  extra?: { heading: string; text: string; href: string; link: string; image: WebsiteCard["image"]; alt: string };
}

export interface CaseStudy extends Words {
  website: WebsiteCard;
}

const WORDS: Record<string, Words> = {
  "aviad-tendler": {
    picture: "door",
    pictureLabel: "an open door",
    label: "Aviad Tendler, addiction recovery, Israel",
    heading: "No judgment.",
    intro: "He’s been where his clients are. The website tells his story, so people can be vulnerable with him.",
    need: {
      heading: "Someone here may be ashamed.",
      text: "They won’t fill in a long form. First they need to feel that this person understands.",
    },
    steps: {
      listen: "We went over the first version together. We took out the questionnaire, and put his story first.",
      research: "We looked at what people in Israel really type into Google about addiction.",
      personas: "We mapped 24 kinds of people. Families have their own page, and so do professionals.",
      website:
        "The brand book came first. Black, off-white and one amber, with black and white photos. Then his story, the guides, and a page for a hard night.",
      people:
        "A podcast, filmed with several cameras. We edit it, add Hebrew subtitles and cut it into reels. He writes his own articles, and we publish them.",
      track: "We see how many people open WhatsApp from the website, and which page they were on.",
      improve: "It went live in November 2026, so it’s early. The next guides follow what people search for.",
    },
    finding: {
      heading: "Most people weren’t searching for help.",
      text: "They were trying to understand. So the guides explain first, and nobody is pushed to call.",
    },
  },
  acorn: {
    picture: "truck",
    pictureLabel: "a removals truck",
    label: "Acorn, family removalists, Central Coast",
    heading: "No surprises on moving day.",
    intro: "A fixed price, and the same crew from start to finish. That’s the first thing you see.",
    need: {
      heading: "Strangers in your home, on a stressful day.",
      text: "People want to know two things: what it costs, and who’s coming.",
    },
    steps: {
      listen: "They asked for plain words, the way removalists talk. So that’s how the website talks.",
      research: "We checked who comes up on Google, suburb by suburb.",
      personas:
        "Families, people moving to a smaller home, retirement villages and real estate agents. They want someone they can trust, not a flashy website.",
      website: "The fixed price and the crew come first. It’s a family business since 1996, and you can see it.",
      people: "Google ads for people who are moving now. Facebook and Instagram, so people know them. And a game.",
      track: "Every enquiry is on one board: new, contacted, quoted, booked, completed.",
      improve: "A report every month. And we started telling Google which enquiries became booked jobs.",
    },
    finding: {
      heading: "The quote form was too far down.",
      text: "On a phone it sat under a long article. We moved it up, on every page our ads go to.",
    },
    extra: {
      heading: "How steep is your street?",
      text: "Acorn moves furniture, so we measured 7,565 streets. Type in yours and see how steep it is.",
      href: ACORN_GAME,
      link: "Try your street",
      image: { src: "/images/site/acorn-steep-street.webp", width: 1147, height: 717 },
      alt: "A drawing of an Acorn removals truck climbing a steep street",
    },
  },
  "temple-of-the-soul": {
    picture: "flame",
    pictureLabel: "a candle",
    label: "Temple of the Soul, Andrew’s practice, Central Coast",
    heading: "It starts with a conversation.",
    intro: "People come to Andrew with big things. So the website is quiet, and shows who he is and how he trained.",
    need: {
      heading: "People want to know who he is.",
      text: "Before they tell someone something big, they want to see a real person.",
    },
    steps: {
      listen: "Andrew said the first version read like AI. He was right, so we started the words again.",
      research: "We looked at others who do this work in Australia. We planned hundreds of pages, then kept only the ones we could write properly.",
      website:
        "We rewrote the pages in the way he talks. Later we changed the colours too, to the ones on his own postcard.",
      people: "Guides and a journal, about the things people ask him.",
      track: "The old website counted nothing. Now we see how many people click to book.",
      improve: "A report every month. And he has his own line to the website: he types or says what to change.",
    },
    finding: {
      heading: "His own words were already there.",
      text: "We read 28 posts he wrote himself, and wrote down how he talks. Then we rewrote the website from that.",
    },
  },
  "dry-ice-blasters": {
    picture: "flake",
    pictureLabel: "a snowflake",
    label: "Dry Ice Blasters, industrial cleaning, Central Coast",
    heading: "Easy to book.",
    intro: "Send a form or call. A fixed quote comes back within 24 business hours.",
    need: {
      heading: "Most people have never seen it done.",
      text: "They want to see that it works, and get a price without waiting.",
    },
    steps: {
      research: "We read the competitors’ websites. Many show prices. We didn’t find one that said where its facts came from.",
      personas: "Food factories, boats, old buildings, workshops. Each one has its own page.",
      website:
        "Two ways to book. Real jobs with before and after photos: a golf club fryer, a Porsche 911, a garage after a fire.",
      people: "Google ads. Each service has its own ad, and the ad goes to the page about that service.",
      track: "Forms, calls and emails, all in one list. Each person is counted once.",
      improve: "We block the searches that bring the wrong jobs, like people who want to buy dry ice.",
    },
    finding: {
      heading: "Enquiries came from five places.",
      text: "No list had them all. So first we put them together, and only then we looked at the ads.",
    },
  },
  "rainbow-retreat": {
    picture: "gum",
    pictureLabel: "a gum tree",
    label: "Rainbow Retreat, eco retreat, Lake Macquarie",
    heading: "You can feel the place.",
    intro: "77 acres of bushland, opening in 2027. People can register their interest now.",
    need: {
      heading: "It isn’t open yet.",
      text: "So the website has one job: feel the land, and leave your details.",
    },
    steps: {
      listen: "We started from their own leaflet. Their colours, their words.",
      research: "We checked what people search for when they want a few days in nature.",
      personas: "Two groups: guests, and people who want to run a retreat there. The second group has its own page.",
      website: "The land comes first. There’s a page about Country, and it’s clear about what isn’t open yet.",
      track: "Every enquiry is saved, and goes out by email too.",
      improve: "When it opens, “register” becomes “book”.",
    },
    finding: {
      heading: "People don’t search for “eco retreat”.",
      text: "In New South Wales, about 30 searches a month. “Glamping” has about 3,600. So we know which words to use.",
    },
  },
  "nick-kenny": {
    picture: "mic",
    pictureLabel: "a microphone",
    label: "Nick Kenny, school speaker, Australia",
    heading: "Schools know who they’re booking.",
    intro: "Two programs, words from school leaders, and Nick’s own number right there.",
    need: {
      heading: "A school chooses who stands in front of its students.",
      text: "So they look carefully. They want to hear him, and to hear from other schools.",
    },
    steps: {
      listen: "Nick gave us feedback, round after round. One page now goes straight to what the program is.",
      research: "First we went through everything he had: the old website, his brand book and his articles.",
      personas: "Principals, year advisers and heads of wellbeing. The people who decide.",
      website: "Each program has its own page. His video is at the top, and the numbers say where they come from.",
      people: "His articles are on his own website, in full. And we started cutting his talks into short videos.",
      track: "Which guides schools download, and who gets in touch.",
      improve: "A report every month, and we plan around the school year.",
    },
    finding: {
      heading: "Visitors follow the school calendar.",
      text: "When schools are on holiday, it goes quiet. So the work has to be ready before the term starts.",
    },
  },
  "expert-exterminating": {
    picture: "skyline",
    pictureLabel: "the New York skyline",
    label: "Expert Exterminating, pest control, New York City",
    heading: "Pick your problem, get a quote.",
    intro: "In English or in Spanish.",
    need: {
      heading: "Someone just saw a rat.",
      text: "They want to know two things: do you come to my street, and when.",
    },
    steps: {
      research: "On Google, nearly everyone saw one page only: the homepage.",
      website:
        "We moved the website without losing the old addresses. You pick your problem and ask for a quote. The hours are the real ones, closed on Saturday.",
      people: "Pages for each pest and each area, in English and in Spanish.",
      improve: "We look at which pages Google shows, and take out the ones that help nobody.",
    },
    finding: {
      heading: "We built too many pages.",
      text: "One for every service in every neighbourhood. Google ignored most of them. So we cut about 2,900 pages to 389.",
    },
  },
  moldact: {
    picture: "house",
    pictureLabel: "a house with the light on",
    label: "MoldAct, mold removal, Washington DC to South Florida",
    heading: "Book a free inspection.",
    intro: "By form or by phone. In English or in Spanish.",
    need: {
      heading: "Mold scares people.",
      text: "It’s easy to sell too much to someone who’s scared. So the website stays calm, and says what’s true.",
    },
    steps: {
      research: "We looked at what people search for, town by town.",
      website: "Calm words, and one next step: a free inspection.",
      people: "Guides and area pages. We built the guides again, and they say where the facts come from.",
      track: "Every enquiry goes straight into the system the team works with.",
      improve: "We cut the pages Google had from 2,079 to 538. Fewer pages, and better ones.",
    },
    finding: {
      heading: "In some towns, people wanted a test.",
      text: "Not a removal. They want to know if it’s mold before they fix it. So the page has to start there.",
    },
  },
  "flood-damage-experts": {
    picture: "drop",
    pictureLabel: "a drop of water",
    label: "Flood Damage Experts, Baltimore, New Jersey and Miami",
    heading: "Call any time, day or night.",
    intro: "The phone number comes first. In English or in Spanish.",
    need: {
      heading: "There’s water on the floor.",
      text: "Nobody wants to read a website now. They want a number to call.",
    },
    steps: {
      research: "We looked at how homes flood in each place.",
      website: "The phone comes first, on every page. There are pages for 55 areas.",
      people: "Guides and free tools, in plain words.",
      track: "Every enquiry is saved in one place.",
      improve: "It’s still a young website, and we keep working on it.",
    },
    finding: {
      heading: "Every place floods in its own way.",
      text: "Most homes in Miami have no basement, so a page about a flooded basement doesn’t belong there. Each area is written for how it floods.",
    },
  },
};

/** One for each website on Work, in the same order. */
export const CASE_STUDIES: CaseStudy[] = [...WEBSITES, ...URGENT_WEBSITES].map((website) => ({
  website,
  ...WORDS[website.slug],
}));
