/** The websites shown on Home (short) and Work (full). */
export interface Website {
  name: string;
  href: string;
  image: { src: string; width: number; height: number };
  alt: string;
  /** Home. */
  kind: string;
  short: string;
  /** Work. */
  label: string;
  heading: string;
  text: string;
}

export const WEBSITES: Website[] = [
  {
    name: "Aviad Tendler",
    href: "https://aviadtendler.com",
    image: { src: "/images/site/work-aviad-tendler.webp", width: 1250, height: 780 },
    alt: "Aviad Tendler’s homepage: a black and white portrait beside a large Hebrew headline",
    kind: "Addiction recovery",
    short: "No judgment. His own story, so people can be vulnerable.",
    label: "Aviad Tendler, addiction recovery, Israel",
    heading: "No judgment.",
    text: "He’s been where his clients are. The website tells his story, so people can be vulnerable with him.",
  },
  {
    name: "Acorn",
    href: "https://acornfurnitureremovals.com.au",
    image: { src: "/images/site/work-acorn.webp", width: 1250, height: 764 },
    alt: "Acorn Furniture Removals homepage",
    kind: "Family removalists",
    short: "A fixed price, and the same crew from start to finish.",
    label: "Acorn, family removalists, Central Coast",
    heading: "No surprises on moving day.",
    text: "A fixed price, and the same crew from start to finish. That’s the first thing you see.",
  },
  {
    name: "Temple of the Soul",
    href: "https://www.templeofthesoul.org",
    image: { src: "/images/site/work-temple-of-the-soul.webp", width: 1250, height: 718 },
    alt: "Temple of the Soul homepage",
    kind: "Andrew’s practice",
    short: "Quiet, clear, and it starts with a conversation.",
    label: "Temple of the Soul, Andrew’s practice, Central Coast",
    heading: "It starts with a conversation.",
    text: "People come to Andrew with big things. So the website is quiet, and shows who he is and how he trained.",
  },
  {
    name: "Dry Ice Blasters",
    href: "https://dryiceblasters.com.au",
    image: { src: "/images/site/work-dry-ice-blasters.webp", width: 1250, height: 655 },
    alt: "Dry Ice Blasters homepage",
    kind: "Industrial cleaning",
    short: "Two ways to book, and a fixed quote within 24 business hours.",
    label: "Dry Ice Blasters, industrial cleaning, Central Coast",
    heading: "Easy to book.",
    text: "Send a form or call. A fixed quote comes back within 24 business hours.",
  },
  {
    name: "Rainbow Retreat",
    href: "https://rainbowretreat.com.au",
    image: { src: "/images/site/work-rainbow-retreat.webp", width: 1250, height: 779 },
    alt: "Rainbow Retreat homepage: gum trees around a green lawn",
    kind: "Eco retreat",
    short: "77 acres of bushland, and you can feel the place.",
    label: "Rainbow Retreat, eco retreat, Lake Macquarie",
    heading: "You can feel the place.",
    text: "77 acres of bushland, opening in 2027. People can register their interest now.",
  },
  {
    name: "Nick Kenny",
    href: "https://nickdkenny.com",
    image: { src: "/images/site/work-nick-kenny.webp", width: 1250, height: 780 },
    alt: "Nick Kenny’s homepage: Nick in front of a full school hall",
    kind: "School speaker",
    short: "Two programs, and Nick’s own number right there.",
    label: "Nick Kenny, school speaker, Australia",
    heading: "Schools know who they’re booking.",
    text: "Two programs, words from school leaders, and Nick’s own number right there.",
  },
];
