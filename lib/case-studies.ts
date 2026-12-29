import { ACORN_GAME, URGENT_WEBSITES, WEBSITES, type WebsiteCard } from "./clients";
import type { PictureName } from "./lights/scenes";
import type { ProcessStep } from "./process";
import type { EssaySource, Question } from "./types";

/** Paragraphs can link words with [words](address). */
interface Section {
  /** The step of the 90 days it belongs to. A step that didn't happen has no section. */
  step: ProcessStep;
  heading: string;
  text: string[];
}

interface Words {
  /** Its own shape made of lights, and what it shows. */
  picture: PictureName;
  pictureLabel: string;
  label: string;
  heading: string;
  /** What people type into Google, for the browser tab and the search result. */
  searchTitle: string;
  /** The whole story in two or three sentences. */
  answer: string;
  /** What the website had to do. */
  need: { heading: string; text: string };
  facts: { name: string; text: string }[];
  sections: Section[];
  /** The one thing we found that changed the work. */
  finding: { heading: string; text: string };
  change: { heading: string; text: string[] };
  questions: Question[];
  sources: EssaySource[];
  extra?: { heading: string; text: string; href: string; link: string; image: WebsiteCard["image"]; alt: string };
}

export interface CaseStudy extends Words {
  website: WebsiteCard;
}

/** When the words below were last changed. */
export const CASE_STUDIES_PUBLISHED = "2026-12-29";
export const CASE_STUDIES_UPDATED = "2026-12-29";

const GOOGLE_SPAM: EssaySource = {
  name: "Google, Spam policies for Google web search",
  url: "https://developers.google.com/search/docs/essentials/spam-policies",
};
const GOOGLE_HELPFUL: EssaySource = {
  name: "Google, Creating helpful, reliable, people-first content",
  url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
};
const GOOGLE_MOVE: EssaySource = {
  name: "Google, Site moves with URL changes",
  url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
};
const EPA_GUIDE: EssaySource = {
  name: "US Environmental Protection Agency, A brief guide to mold, moisture and your home",
  url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
};
const live = (website: string): EssaySource => ({ name: `${website}, checked on the live website on 29 December 2026` });

const WORDS: Record<string, Words> = {
  "aviad-tendler": {
    picture: "door",
    pictureLabel: "an open door",
    label: "Aviad Tendler, addiction recovery, Israel",
    heading: "No judgment.",
    searchTitle: "A website for an addiction recovery coach",
    answer:
      "Aviad helps people leave addiction, and he’s been there himself. We put his story first, took out the long questionnaire, and wrote guides for people who aren’t ready to call. It went live in November 2026.",
    need: {
      heading: "Someone here may be ashamed.",
      text: "They won’t fill in a long form. First they need to feel that this person understands.",
    },
    facts: [
      { name: "Who", text: "Aviad Tendler, who works on his own" },
      { name: "Where", text: "Israel, in Hebrew" },
      { name: "Live since", text: "16 November 2026" },
      { name: "What we did", text: "Personas, brand book, website, guides, podcast and reels, search research" },
    ],
    sections: [
      {
        step: "listen",
        heading: "What did we change after the first version?",
        text: [
          "The first version was built like a service. It had a questionnaire, a list of who it’s for, and an explanation of the program. Everything was correct, and it felt like an application form.",
          "Then we sat on a call and went over it together. What makes someone trust Aviad is that he was addicted for 15 years and people around him didn’t see it. So his story moved to the top. We deleted the questionnaire. The only thing we ask now is one WhatsApp message.",
        ],
      },
      {
        step: "research",
        heading: "What do people search for when they’re worried about addiction?",
        text: [
          "We checked how many people in Israel search for each phrase in a month. About 1,000 search “what is dopamine”. About 1,000 search for the word “addiction”. About 320 search for how to stop using cannabis.",
          "Most of the phrases that ask for help directly were too small for Google to give a number. And almost everything a parent or a partner would type had no number either. That doesn’t mean nobody searches. It means you can’t build the website around those words.",
        ],
      },
      {
        step: "personas",
        heading: "Who comes to a website like this?",
        text: [
          "We mapped 24 kinds of people. The person who’s still using and tells nobody. The one who stopped and doesn’t know what to do with the day after. The mother. The partner. The therapist who wants to send someone.",
          "They don’t need the same page. So families have their own guide, and professionals have a page about who Aviad takes and who he sends to someone else.",
        ],
      },
      {
        step: "website",
        heading: "How do you design for someone who’s ashamed?",
        text: [
          "The brand book came before the website, 26 pages of it, with three directions to choose from. The one we chose is called Truth. Black, off-white, one amber, and black and white photos. No smiling people on a beach.",
          "One page came from Aviad’s own idea. It’s for a hard night. There’s one minute of breathing with a timer, the emergency numbers, and a post from his journal. We don’t track anyone on that page.",
          "Shame is not only a feeling we guessed. [A review of the research from 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6311321) says stigma plays a part in recovery, though maybe not a direct one. So the website never asks “are you an addict?”.",
        ],
      },
      {
        step: "people",
        heading: "What brings people to him?",
        text: [
          "His own words. Aviad has written on Facebook for years, so more than 70 of those posts are now a journal on his website, exactly as he wrote them. He also writes new articles. He sends the text and the sources, and we publish.",
          "Then the podcast. The first full episode we edited is 75 minutes, filmed with several cameras, with Hebrew subtitles. The short reels are cut from the same conversations.",
        ],
      },
      {
        step: "track",
        heading: "How do we know if it works?",
        text: [
          "We count one thing: how many people open WhatsApp from the website, and which page they came from. Someone who opened WhatsApp didn’t always send a message, so we ask Aviad who really wrote to him.",
        ],
      },
    ],
    finding: {
      heading: "Most people weren’t searching for help.",
      text: "They were trying to understand. So the guides explain first, and nobody is pushed to call.",
    },
    change: {
      heading: "What changed?",
      text: [
        "It’s too early to say. The website is weeks old, and Google hasn’t shown most of the pages yet. When there’s something real to show, I’ll put it here.",
        "What’s different already: Aviad has one place that sounds like him, and he keeps adding to it himself.",
      ],
    },
    questions: [
      {
        question: "Should a recovery coach tell their own story on the website?",
        answer:
          "If you’re comfortable with it, yes, and put it first. But you decide what stays out, and it doesn’t have to be everything.",
      },
      {
        question: "Do I need a contact form?",
        answer:
          "Not always. For people who are ashamed, one short message feels easier than a form. Aviad’s main button opens WhatsApp.",
      },
      {
        question: "Can I use posts I already wrote on Facebook?",
        answer: "Yes. They’re already in your voice. We give each one a clear title, so people can find it on Google.",
      },
    ],
    sources: [
      {
        name: "Crapanzano and others, The association between perceived stigma and substance use disorder treatment outcomes: a review, 2018",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6311321",
      },
      { name: "Google Ads search numbers, Israel, monthly and rounded", date: "2026-12-07" },
      live("aviadtendler.com"),
    ],
  },
  acorn: {
    picture: "truck",
    pictureLabel: "a removals truck",
    label: "Acorn, family removalists, Central Coast",
    heading: "No surprises on moving day.",
    searchTitle: "A website and Google ads for a removalist",
    answer:
      "Acorn has moved families on the Central Coast since 1996, and only one page of its website came up on Google. We gave each suburb its own page, put the price and the crew first, moved the quote form up, and connected the ads to all of it.",
    need: {
      heading: "Strangers in your home, on a stressful day.",
      text: "People want to know two things: what it costs, and who’s coming.",
    },
    facts: [
      { name: "Who", text: "The Page family, two generations" },
      { name: "Where", text: "Central Coast and Lake Macquarie, NSW" },
      { name: "Since", text: "May 2026" },
      { name: "What we did", text: "Website, suburb pages, Google ads, Facebook and Instagram, videos, a game, one board for every enquiry" },
    ],
    sections: [
      {
        step: "listen",
        heading: "How should a removalist sound?",
        text: [
          "Like a removalist. That was the first thing they asked for in May, plain words. So we made a list of words to stay away from, like “seamless” and “hassle-free”.",
          "Instead we use short sentences, names, years and prices. “The team who quotes is the team who does the move” says more than “professional service”.",
        ],
      },
      {
        step: "research",
        heading: "Why did only one page come up on Google?",
        text: [
          "In May we checked the searches where Acorn came up. Each time it was the homepage. The website had 57 pages, and for Google the others weren’t there.",
          "So someone who searched for a removalist in their own suburb had no page that spoke to them. That’s what we had to fix first.",
        ],
      },
      {
        step: "personas",
        heading: "Who is moving house?",
        text: [
          "Families. People going from a big house to a small one. People moving into a retirement village, often with a son or a daughter helping.",
          "Most of them are not looking for something flashy. When Acorn asked for a “wow” on the homepage, we didn’t add animation. We added a medal with the year, 1996, and bigger words. For this person, 30 years on the Coast is the wow.",
        ],
      },
      {
        step: "website",
        heading: "What should be on a removalist’s website?",
        text: [
          "The price, first. NSW government advice is to [always ask for a written quote](https://www.nsw.gov.au/legal-and-justice/consumer-rights-and-protection/be-a-smart-consumer/choosing-a-removalist), where the removalist can account for every charge. So Acorn says it straight: a fixed written price, not “starting from”. The website also says what a normal three-bedroom move costs.",
          "Then who’s coming, and the insurance. Then the quote form, with what happens after you send it and the six questions people ask before they do.",
          "Each suburb has its own page, and so does each kind of move.",
        ],
      },
      {
        step: "people",
        heading: "Google ads or Facebook, for a removalist?",
        text: [
          "Both, and they do different jobs. Google ads are for someone who’s moving. If you search for a removalist in Terrigal, you see an ad about Terrigal, and it opens the Terrigal page. At the start everything was in one big group, and the ads were too general.",
          "On Facebook most people aren’t moving this week. So in December we changed those ads. They don’t ask for a quote. They show the team, and customers telling how their move went. When it’s time to move, you already know them.",
        ],
      },
      {
        step: "track",
        heading: "What happens to an enquiry?",
        text: [
          "It goes on one board, with the suburbs, the date and the stairs: new, contacted, quoted, booked, completed. When we know which ad it came from, that’s there too.",
          "Then we tell Google which enquiries became booked jobs, so it can look for more people like them. Only some of them can be matched to an ad, so we don’t pretend it’s the full picture.",
        ],
      },
    ],
    finding: {
      heading: "The quote form was too far down.",
      text: "On a phone it sat under a long article. We moved it up, on every page our ads go to.",
    },
    change: {
      heading: "What changed?",
      text: [
        "The quote form is near the top now, on every page our ads go to. Each suburb page talks about that suburb, and an ad about Terrigal opens the page about Terrigal.",
        "Every enquiry is in one place, so nobody gets lost between the phone, the form and the email. And on Facebook, people meet the team before they need to move.",
        "It’s not finished. We’re still working on the map at the top of Google, because that’s where most people on the Coast choose.",
      ],
    },
    questions: [
      {
        question: "Does a removalist need a page for every suburb?",
        answer:
          "For the suburbs where you really want work, yes, if you have something true to say about each one. Not for every suburb on the map. Pages that only change the name don’t help anyone.",
      },
      {
        question: "Should I put prices on my website?",
        answer:
          "Put enough so people know if you’re for them. Acorn shows a normal range for a three-bedroom move, and then gives a fixed price in writing.",
      },
      {
        question: "Where should the quote form go?",
        answer: "Near the top, before the long text. Then check it on your own phone, because that’s where people see it.",
      },
    ],
    sources: [
      {
        name: "NSW Government, Choosing a removalist",
        url: "https://www.nsw.gov.au/legal-and-justice/consumer-rights-and-protection/be-a-smart-consumer/choosing-a-removalist",
      },
      live("acornfurnitureremovals.com.au"),
    ],
    extra: {
      heading: "How steep is your street?",
      text: "Acorn moves furniture, so we measured 7,565 streets from Woy Woy to Newcastle, with height data from Geoscience Australia. The steepest is Kateena Avenue in Tascott, at 26.1%. It gives people a reason to talk about a removalist when nobody’s moving.",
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
    searchTitle: "A website for a therapist, in his own words",
    answer:
      "Andrew told us the first version of his website read like AI. He was right. So we read 28 posts he wrote himself, wrote down how he talks, and rewrote the pages from that. It went live in July 2026.",
    need: {
      heading: "People want to know who he is.",
      text: "Before they tell someone something big, they want to see a real person.",
    },
    facts: [
      { name: "Who", text: "Andrew, a counsellor and shamanic healer" },
      { name: "Where", text: "Central Coast, with visits to Sydney and the Gold Coast" },
      { name: "Live since", text: "29 July 2026" },
      { name: "What we did", text: "Research, brand, website, his voice, guides, booking, a line to the website" },
    ],
    sections: [
      {
        step: "listen",
        heading: "What do you do when a website sounds like AI?",
        text: [
          "You don’t fix a few words. You go back to how the person really talks.",
          "Andrew had 28 posts from his old website. He starts with himself, with something that happened in his own body. He writes a long sentence and then a very short one. He makes a dry joke in brackets. When he uses a hard word, he explains it straight away.",
          "We wrote all of that down, with a list of things he’d never say. Then we rewrote the services, the guides and the newer posts. His own 28 posts stayed his.",
        ],
      },
      {
        step: "research",
        heading: "Does a healer need a page for every city?",
        text: [
          "That was the first idea: hundreds of pages, every service in every city. We dropped it before we built it, because Andrew is one person and the pages would all say the same thing. We decided on 30 to 50 pages that someone really wrote.",
          "Then we checked the numbers, and they agreed. “Shamanic healing sydney” gets about 20 searches a month in Australia, and the Gold Coast gets about 10. What people do type is “near me”, more than 1,000 times a month in all its versions. So only the cities he visits have a page.",
        ],
      },
      {
        step: "website",
        heading: "How did we choose the look?",
        text: [
          "We built two designs on the same test website, with a button to change between them. Andrew chose on his own screen, with his own words in it, and not from a picture.",
          "A month after the launch he sent us the postcard he gives to people, in gold and dark grey. The website didn’t match it. So we changed the colours of the whole website to his.",
        ],
      },
      {
        step: "people",
        heading: "What does he write about?",
        text: [
          "What people ask him before they come. Google’s own advice is to show [first-hand expertise](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), and that’s something only Andrew has. The old addresses still work too, so people who saved a page can find it.",
        ],
      },
      {
        step: "track",
        heading: "What did the old website count?",
        text: [
          "Nothing. So there was no way to know what works. Now we see how many people click to book, and each month we read every enquiry and count only the real ones.",
        ],
      },
      {
        step: "improve",
        heading: "Can he change the website himself?",
        text: [
          "Yes. We built him a page where he types what he wants to change, or says it. He sees it on a practice copy first, and then presses publish. The safety warnings on his services are locked, so a quick change can’t remove them.",
          "He used it on his own, without asking us.",
        ],
      },
    ],
    finding: {
      heading: "His own words were already there.",
      text: "28 posts, written before any of us came. We only had to read them.",
    },
    change: {
      heading: "What changed?",
      text: [
        "The website sounds like him, and it looks like the postcard he gives people. When something changes, he can change it himself, and he does.",
        "We can also see now how many people click to book. Before the new website nobody counted, so there was nothing to learn from.",
      ],
    },
    questions: [
      {
        question: "Can AI write a website for a therapist?",
        answer:
          "It can write a draft. But if it doesn’t start from your own words, people feel it. Give it things you wrote or said yourself, and then read every page.",
      },
      {
        question: "I don’t have anything written. What do we use?",
        answer: "Talk. Record yourself answering what people ask you before they book. That’s your voice.",
      },
      {
        question: "Does Google punish text written with AI?",
        answer:
          "Google says it looks at whether the content helps people, and not at how it was made. Many pages made only to catch searches are against its rules, with AI or without it.",
      },
    ],
    sources: [
      GOOGLE_HELPFUL,
      {
        name: "Google, Guidance about AI-generated content",
        url: "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content",
      },
      GOOGLE_SPAM,
      { name: "Google Ads search numbers, Australia, monthly", date: "2026-07-29" },
      live("templeofthesoul.org"),
    ],
  },
  "dry-ice-blasters": {
    picture: "flake",
    pictureLabel: "a snowflake",
    label: "Dry Ice Blasters, industrial cleaning, Central Coast",
    heading: "Easy to book.",
    searchTitle: "A website and Google ads for an industrial cleaning company",
    answer:
      "Dry ice blasting cleans machines without water or chemicals, and most people have never seen it. So the website shows real jobs, answers the price question, and says where its facts come from.",
    need: {
      heading: "Most people have never seen it done.",
      text: "They want to see that it works, and get a price without waiting.",
    },
    facts: [
      { name: "Who", text: "Dry Ice Blasters, West Gosford" },
      { name: "Where", text: "Central Coast, Sydney to Newcastle" },
      { name: "Google ads rebuilt", text: "July and August 2026" },
      { name: "What we did", text: "Website, industry pages, guides with sources, Google ads, job stories, one list of enquiries" },
    ],
    sections: [
      {
        step: "research",
        heading: "What were the competitors missing?",
        text: [
          "They show prices, and that’s good. But we read the ones that come up in our area, and none of them said where its safety facts come from. No standard, no regulator.",
          "Then we looked at our own guides, and they had the same problem. Thousands of words and not one source. So we fixed ours first.",
        ],
      },
      {
        step: "personas",
        heading: "Who needs dry ice blasting?",
        text: [
          "A food factory that can’t have water near the machines. A boat owner. A builder after a fire. A workshop with a car on the hoist. They all need the same machine, and they worry about different things.",
          "So each one has its own page. A food manager wants to know about hygiene. A builder wants to know about insurance.",
        ],
      },
      {
        step: "website",
        heading: "How do you explain something people haven’t seen?",
        text: [
          "You show one real job. A deep fryer at Shelly Beach Golf Club was out of use, because it was too dirty. The page shows the same panel before and after, the burner, and 20 seconds of video. There’s also a Porsche 911, and a garage in Terrigal after a fire.",
          "And you say what it doesn’t do. Dry ice cleans, but it doesn’t sanitise. [Food Standards Australia New Zealand](https://www.foodstandards.gov.au/business/food-safety/cleaning-and-sanitising) explains that these are two different things. A food manager knows that, and if you hide it you lose them.",
        ],
      },
      {
        step: "people",
        heading: "How did we set up the Google ads?",
        text: [
          "Each service has its own ad, and the ad opens the page about that service. If you search for fryer cleaning, you get to the fryer.",
          "We also made a mistake. We blocked the word “equipment”, because people who want to buy a machine were clicking. It also blocked 14 of our own searches, like cleaning brewery equipment. Google doesn’t warn you about it. We found it in July, because we checked. Now we test each blocked word before it goes in.",
        ],
      },
      {
        step: "track",
        heading: "Where do the enquiries come from?",
        text: [
          "Forms, calls, voicemail, and emails straight to the office. The main list had about one in five of them. We went through all the places by hand, and counted each person once.",
        ],
      },
    ],
    finding: {
      heading: "Enquiries came from five places.",
      text: "No list had them all. So first we put them together, and only then we looked at the ads.",
    },
    change: {
      heading: "What changed?",
      text: [
        "The guides have sources now, and the food guide says clearly what dry ice can’t do. There are three real jobs to look at, with photos from each one.",
        "The page about what it costs answers the question everyone has and few people want to write about. And we set up each ad to open the page about the thing you searched for.",
      ],
    },
    questions: [
      {
        question: "How do I get my business quoted in Google’s AI answers?",
        answer:
          "Nobody can promise it. What helps is one page that answers one real question fully, with real prices and sources. A general page about the company doesn’t answer anything.",
      },
      {
        question: "What if I only have a few jobs to show?",
        answer:
          "Show those, and show them well. Three real jobs with real photos are better than ten made-up examples.",
      },
      {
        question: "Why do my Google ads bring the wrong people?",
        answer:
          "Look at the exact words they typed. Block the ones that aren’t for you, and then check that you didn’t block your own services too.",
      },
    ],
    sources: [
      {
        name: "Food Standards Australia New Zealand, Cleaning and sanitising",
        url: "https://www.foodstandards.gov.au/business/food-safety/cleaning-and-sanitising",
      },
      {
        name: "Dry Ice Blasters, the fryer at Shelly Beach Golf Club",
        url: "https://dryiceblasters.com.au/projects/commercial-deep-fryer-dry-ice-clean-shelly-beach-golf-club/",
      },
      live("dryiceblasters.com.au"),
    ],
  },
  "rainbow-retreat": {
    picture: "gum",
    pictureLabel: "a gum tree",
    label: "Rainbow Retreat, eco retreat, Lake Macquarie",
    heading: "You can feel the place.",
    searchTitle: "A website for a retreat that isn’t open yet",
    answer:
      "Rainbow Retreat is 77 acres of bushland that opens in 2027. The website doesn’t sell anything yet. It lets people feel the land and leave their details, and it uses the words people really search for.",
    need: {
      heading: "It isn’t open yet.",
      text: "So the website has one job: feel the land, and leave your details.",
    },
    facts: [
      { name: "Who", text: "Rainbow Retreat, an eco retreat" },
      { name: "Where", text: "Wyee, on Lake Macquarie, about 90 minutes from Sydney" },
      { name: "Live since", text: "October 2026" },
      { name: "What we did", text: "Search research, website, pages for guests and for retreat hosts, monthly check" },
    ],
    sections: [
      {
        step: "listen",
        heading: "Where did the look come from?",
        text: [
          "From their own leaflet. It already had the colours, the logo with the hills and the bridge, and the words they like. So we didn’t invent a brand. We made the website match what they already hand to people.",
          "They wanted it simple and professional, so the pages are short.",
        ],
      },
      {
        step: "research",
        heading: "Do people search for “eco retreat”?",
        text: [
          "Almost nobody. We checked 74 searches in August 2026. “Eco retreat nsw” gets about 30 a month in Australia. “Farm stay nsw” gets 2,400. “Glamping nsw” gets 3,600.",
          "It’s the same guest and the same place, with a different word. An owner calls it eco-tourism, and a person who wants a weekend away doesn’t.",
        ],
      },
      {
        step: "personas",
        heading: "Who is a retreat website for?",
        text: [
          "Two people. The guest, who wants a few days with trees around. And the host, who wants to bring a group and run their own retreat there. The host has a separate page, and we ask how big the group is.",
          "Hosts almost don’t search on Google for a place. We checked it twice, because zero looked wrong. General searches like “venue hire sydney” get about 1,000 a month, so people do look for venues. They just don’t type it with the word retreat. So for hosts, you reach out to them yourself.",
        ],
      },
      {
        step: "website",
        heading: "What do you put on a website before you open?",
        text: [
          "The land first. Then a clear line that bookings aren’t open, and that it’s planned for 2027. You can register, call or send an email. We don’t say how many people can sleep there, or take money for something that isn’t ready.",
          "There’s also a page about Country. It says what the public records say, and that the custodians are the ones to speak. [The page](https://rainbowretreat.com.au/country/) will change when the custodians say what they want there.",
        ],
      },
    ],
    finding: {
      heading: "People don’t search for “eco retreat”.",
      text: "In New South Wales they search for “glamping”, more than 100 times as often. So we know which words to use.",
    },
    change: {
      heading: "What changed?",
      text: [
        "The place has a website that looks like its own leaflet, before the first guest arrives. The guest and the host each have their own page.",
        "And we know which words to use. The next step is to be found by people who’ve never heard the name.",
      ],
    },
    questions: [
      {
        question: "When should I build the website, before or after I open?",
        answer:
          "Before. Google needs time to know you, and you can collect people who want to come. Just be very clear about what isn’t open.",
      },
      {
        question: "How do I find the words my guests use?",
        answer:
          "Check the search numbers, and ask people how they’d describe your place to a friend. It’s often not the word you use.",
      },
      {
        question: "Zero searches. Does it mean nobody wants it?",
        answer:
          "No. It means the number is too small for Google to show. Check a more general phrase too, before you decide.",
      },
    ],
    sources: [
      { name: "Google Ads search numbers, 74 searches, Australia, monthly", date: "2026-08-11" },
      { name: "Rainbow Retreat, Country", url: "https://rainbowretreat.com.au/country/" },
      live("rainbowretreat.com.au"),
    ],
  },
  "nick-kenny": {
    picture: "mic",
    pictureLabel: "a microphone",
    label: "Nick Kenny, school speaker, Australia",
    heading: "Schools know who they’re booking.",
    searchTitle: "A website for a school speaker",
    answer:
      "Nick speaks to students, staff and parents about screens and mental health. We gave each program its own page, put the offer before the problem, and put a source under every number. It went live in September 2026.",
    need: {
      heading: "A school chooses who stands in front of its students.",
      text: "So they look carefully. They want to hear him, and to hear from other schools.",
    },
    facts: [
      { name: "Who", text: "Nick Kenny, speaker on youth mental health" },
      { name: "Where", text: "Schools across Australia" },
      { name: "Live since", text: "10 September 2026" },
      { name: "What we did", text: "Website, two program pages, his articles, free guides, a first video from his talks" },
    ],
    sections: [
      {
        step: "listen",
        heading: "What did we get wrong first?",
        text: [
          "The colours. Our first draft had colours that we chose. Nick already had his own, and schools already knew them.",
          "So we went back to his navy blue and his fonts, and added one warm orange for the buttons. After that it was round after round. Nick knows schools much better than we do.",
        ],
      },
      {
        step: "research",
        heading: "What was already there?",
        text: [
          "A lot. We went through the old website, his brand book, his flyers and his articles before we wrote anything. Some of his best guides were sitting there as files, and not many people would find them.",
        ],
      },
      {
        step: "personas",
        heading: "Who decides to book a speaker for a school?",
        text: [
          "Usually more than one person. A year adviser finds him. A head of wellbeing checks him. A principal says yes and pays. Each of them has to show it to the next one.",
          "So the quotes on the website are from people like them, most of them with a name and a role. A principal wants to hear from another principal.",
        ],
      },
      {
        step: "website",
        heading: "What should a speaker’s website show first?",
        text: [
          "What the school gets. The first version of Youth Unplugged opened with the problem, and it was a long scroll until you saw the program. Now it goes straight to the offer: the sessions, what’s included, and then why it matters.",
          "The numbers have a rule. Nick had 15 on his flyer, and at first we could trace only 4. So we published 4, and kept 11 back until there was a source. Now each number on the page says where it’s from. If a principal can’t check a number, they can’t use it when they ask for the money.",
        ],
      },
      {
        step: "people",
        heading: "What brings schools to him?",
        text: [
          "His articles, in full, on his own website and not only on LinkedIn. And free guides, like Seven Tips for a screen-healthy school. A school that downloads a guide has told you what it’s worried about.",
          "He also has hours of talks on film. We started cutting short videos from them.",
        ],
      },
      {
        step: "track",
        heading: "What do we count?",
        text: [
          "Which guides schools ask for, and who gets in touch. We also take out visits from other countries that are mostly robots. It makes the report smaller, and true.",
        ],
      },
    ],
    finding: {
      heading: "Visitors follow the school calendar.",
      text: "When schools are on holiday, it goes quiet. So the work has to be ready before the term starts.",
    },
    change: {
      heading: "What changed?",
      text: [
        "A school can now send one link about one program to its principal. The offer is first, and each number says where it’s from.",
        "We also plan around the school year. In New South Wales the spring holidays [were from 26 September to 12 October](https://education.nsw.gov.au/schooling/calendars/2026). If you look at those two weeks alone, you’d think something broke.",
        "Most people still find him by his name. The next job is to be found by a school that searches for the problem and has never heard of Nick.",
      ],
    },
    questions: [
      {
        question: "Does each program need its own page?",
        answer:
          "Yes. A school searches for its own problem, and it wants to send one link to the principal. A page with everything on it doesn’t do that.",
      },
      {
        question: "Do I need sources under my statistics?",
        answer:
          "Yes. People who spend a school’s money need to check them, and AI search is more likely to use a number when it can see where it came from.",
      },
      {
        question: "When do schools look for speakers?",
        answer:
          "In term time. For Nick, the searches almost stop in the holidays. Have your pages and your emails ready before the term starts.",
      },
    ],
    sources: [
      {
        name: "NSW Department of Education, 2026 term dates",
        url: "https://education.nsw.gov.au/schooling/calendars/2026",
      },
      { name: "Nick Kenny, Youth Unplugged", url: "https://nickdkenny.com/youth-unplugged" },
      live("nickdkenny.com"),
    ],
  },
  "expert-exterminating": {
    picture: "skyline",
    pictureLabel: "the New York skyline",
    label: "Expert Exterminating, pest control, New York City",
    heading: "Pick your problem, get a quote.",
    searchTitle: "A website for a pest control company, and why we cut 2,500 pages",
    answer:
      "We moved a New York pest control company to a new website without losing one old address. Then we learned something the hard way: we had built 2,902 pages, and Google ignored almost all of them. We cut the list to 389.",
    need: {
      heading: "Someone just saw a rat.",
      text: "They want to know two things: do you come to my street, and when.",
    },
    facts: [
      { name: "Who", text: "Expert Exterminating, licensed, since 2006" },
      { name: "Where", text: "New York City, all five boroughs" },
      { name: "New website since", text: "June 2026" },
      { name: "What we did", text: "Moved the website, English and Spanish pages, guides, a cost calculator, a big clean-up" },
    ],
    sections: [
      {
        step: "research",
        heading: "What did Google already know about them?",
        text: [
          "One page. Almost every time Google showed the website, it showed the homepage. For a company with more than 20 services in five boroughs, that’s a lot of people who never saw the right page.",
        ],
      },
      {
        step: "website",
        heading: "How do you change a website without losing Google?",
        text: [
          "You make a list of every old address, and say where each one goes. Google’s advice is the same: [map the old addresses to the new ones](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), send each one straight there, and keep it for at least a year.",
          "There were 21. We checked all 21 on the day we moved, and all of them worked. Some of the names had changed, like “rats control”, so a simple copy would have broken the most visited pages.",
          "The new homepage asks one question: what’s the problem? You pick rats, bed bugs or cockroaches, or say you’re not sure. And the hours are the real ones. Closed on Saturday, and it says so.",
        ],
      },
      {
        step: "people",
        heading: "What do people in New York ask?",
        text: [
          "What it costs. So there’s a guide to what bed bug treatment costs in the city, and a calculator. There are pages for each pest and for the main areas, and all of it is in Spanish too.",
        ],
      },
      {
        step: "improve",
        heading: "Why did we take out 2,500 pages?",
        text: [
          "We had built a page for every service in every neighbourhood, 107 of them, in two languages. On paper it’s smart. In real life the pages were almost the same, and only the name of the neighbourhood changed.",
          "Two weeks after the launch we looked. We had 2,902 pages, and most of them had never been shown to anyone, not even once. Google has [a rule about this](https://developers.google.com/search/docs/essentials/spam-policies), pages made to rank for many similar searches. We didn’t get a penalty. Google just didn’t look at them.",
          "So we chose the 8 services and 21 areas that matter most, kept every main service page and the guides, and asked Google to leave the rest out.",
        ],
      },
    ],
    finding: {
      heading: "We built too many pages.",
      text: "One for every service in every neighbourhood. Google ignored most of them. So we cut 2,902 pages to 389.",
    },
    change: {
      heading: "What changed?",
      text: [
        "The website is smaller and clearer, and no old address was lost. That part worked.",
        "But it’s not finished. In December the homepage was still the page that most people see, and Google still hadn’t picked up many of the others. The next work is on the pages for each borough. I’d rather tell you that than pretend.",
      ],
    },
    questions: [
      {
        question: "Do I need a page for every neighbourhood I serve?",
        answer:
          "No. Make a page where you do a lot of work and have something real to say: jobs, photos, what’s different about the buildings. If only the name changes, don’t make it.",
      },
      {
        question: "Will I lose my place on Google if I change my website?",
        answer:
          "You can, if the old addresses stop working. Make a list of all of them before anything moves, and check each one on the day.",
      },
      {
        question: "Can too many pages hurt a website?",
        answer:
          "Yes. Google spends its time on pages nobody needs, and the good ones wait. We kept about one page in seven.",
      },
    ],
    sources: [
      GOOGLE_MOVE,
      GOOGLE_SPAM,
      live("expertexterminating.com"),
    ],
  },
  moldact: {
    picture: "house",
    pictureLabel: "a house with the light on",
    label: "MoldAct, mold removal, Washington DC to South Florida",
    heading: "Book a free inspection.",
    searchTitle: "A website for a mold removal company",
    answer:
      "Mold scares people, and it’s easy to sell too much to someone who’s scared. MoldAct’s website stays calm, starts with a free inspection, and says where its facts come from. We also cut it from 2,079 pages to 538.",
    need: {
      heading: "Mold scares people.",
      text: "It’s easy to sell too much to someone who’s scared. So the website stays calm, and says what’s true.",
    },
    facts: [
      { name: "Who", text: "MoldAct, licensed mold inspection and removal" },
      { name: "Where", text: "Washington DC, Maryland, New Jersey, New York and South Florida" },
      { name: "New website since", text: "July 2026" },
      { name: "What we did", text: "Voice, website in English and Spanish, area pages, guides, a big clean-up" },
    ],
    sections: [
      {
        step: "research",
        heading: "Where are the people who need them?",
        text: [
          "Not where we first thought. The first plan was built around Baltimore, New Jersey and Miami. Before we moved the old website, we looked at six months of what Google already showed. The searches were around the places where the company really has a branch, and the plan had missed most of them.",
          "So we changed the plan, and gave those branches their own pages. We also made sure the 79 old pages still lead somewhere. If we had moved first and looked later, that would be gone.",
        ],
      },
      {
        step: "website",
        heading: "How do you talk to someone who’s scared?",
        text: [
          "Calmly, and with the truth. We wrote a voice for MoldAct before the pages, and its main idea is this: be the company that also tells you when you don’t need it.",
          "It matters most with testing. The US Environmental Protection Agency says that [if you can see the mold, in most cases you don’t need to test it](https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home). A company that sells tests could stay quiet about that. The voice we wrote says the opposite: tell people.",
          "Then there’s one next step, a free inspection. By form or by phone, in English or in Spanish.",
        ],
      },
      {
        step: "people",
        heading: "What makes a guide about mold worth reading?",
        text: [
          "Sources. There are a lot of scary pages about mold, and few of them say how they know. In November we built the guides people read most again, and each one says where the facts come from.",
          "We also made new pages for towns in Maryland where people really search.",
        ],
      },
      {
        step: "track",
        heading: "What happens to an enquiry?",
        text: [
          "It goes straight into the system the team already works with, and we keep a copy. Then we read them one by one, and we don’t count spam.",
        ],
      },
      {
        step: "improve",
        heading: "Why did we cut it to 538 pages?",
        text: [
          "Because most of the 2,079 pages had never been shown to anyone. And in many searches we were competing with ourselves. For mold testing in one town, Gaithersburg, we had four pages, and none of them came up.",
          "We kept each page that Google had shown at least once, and the most important services in the most important places. If you have four pages about the same thing, make one good one.",
        ],
      },
    ],
    finding: {
      heading: "In some towns, people wanted a test.",
      text: "Not a removal. In the suburbs of Maryland they want to know if it’s mold before they fix it. So the page has to start there.",
    },
    change: {
      heading: "What changed?",
      text: [
        "There’s one good page now where there were four, and each main branch has its own. The guides say where their facts come from.",
        "It’s not finished. For most searches the website still isn’t on the first page of Google, and that takes time. We work on one town at a time, starting where people really search.",
      ],
    },
    questions: [
      {
        question: "Can deleting pages help me on Google?",
        answer:
          "It can, if they’re almost the same or nobody sees them. Before you delete anything, check which pages people really see, and keep those.",
      },
      {
        question: "How do I write about a scary problem without scaring people?",
        answer: "Say what it is, what to do first, and when they don’t need you. Then give one next step.",
      },
      {
        question: "Should I translate my website to Spanish?",
        answer:
          "If you can answer the phone in Spanish, yes. But start with the main pages. Most of the Spanish pages we made at first were never shown, so we kept the ones that were.",
      },
    ],
    sources: [
      EPA_GUIDE,
      GOOGLE_SPAM,
      live("moldact.com"),
    ],
  },
  "flood-damage-experts": {
    picture: "drop",
    pictureLabel: "a drop of water",
    label: "Flood Damage Experts, Baltimore, New Jersey and Miami",
    heading: "Call any time, day or night.",
    searchTitle: "A website for a water damage company",
    answer:
      "When there’s water on the floor, nobody reads. So the phone number comes first, and the first tool tells you what to do before anyone arrives. Each of the 55 areas is written for how homes flood there.",
    need: {
      heading: "There’s water on the floor.",
      text: "Nobody wants to read a website now. They want a number to call.",
    },
    facts: [
      { name: "Who", text: "Flood Damage Experts, water damage repair" },
      { name: "Where", text: "Baltimore, New Jersey and Miami" },
      { name: "New website since", text: "July 2026" },
      { name: "What we did", text: "Website in English and Spanish, 55 area pages, guides, three free tools" },
    ],
    sections: [
      {
        step: "research",
        heading: "Do homes flood the same way everywhere?",
        text: [
          "No, and we almost got it wrong. The first version of the Miami pages talked about flooded basements. Miami homes are mostly built on a slab, straight on the ground, so there’s no basement to flood. We caught it before it went live.",
          "The numbers show how different it is. In 2024, [about 86% of new houses](https://eyeonhousing.org/2025/08/foundation-types-in-2024-slabs-continue-to-rise-crawl-spaces-decline/) in the region that includes Florida were built on slabs. In the region that includes New Jersey, about half had a basement.",
          "So we wrote all 55 areas again. If one line is wrong about your own house, you don’t believe the rest.",
        ],
      },
      {
        step: "website",
        heading: "What does someone need in the first minute?",
        text: [
          "A phone number, and that someone answers at night. It’s at the top of the homepage. After that come the five steps of the work, from checking the damage to fixing it, so you know what will happen in your house.",
          "Everything is in English and in Spanish.",
        ],
      },
      {
        step: "people",
        heading: "Why did we build free tools?",
        text: [
          "Because the first hours matter. The US Environmental Protection Agency says to [dry wet areas within 24 to 48 hours](https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home), so mold doesn’t grow.",
          "The first tool asks what happened, and gives you the steps in order, with a clock for the drying. The second helps you write down the damage, room by room, for the insurance. The third watches the weather in your city, for freezing nights and rain.",
          "They’re free, and you don’t have to sign up. If you never call, they still helped you.",
        ],
      },
      {
        step: "track",
        heading: "Were we even looking at the right numbers?",
        text: [
          "Not at first. At the end of August the report said that almost nobody saw the website. Then we found that we were looking at the address with “www”, and Google counts the one without it separately. The real number was much higher.",
          "It’s a small thing, and it can make you give up on something that’s working. If your report looks dead, check the address first.",
        ],
      },
    ],
    finding: {
      heading: "Every place floods in its own way.",
      text: "Most homes in Miami have no basement, so a page about a flooded basement doesn’t belong there. Each area is written for how it floods.",
    },
    change: {
      heading: "What changed?",
      text: [
        "All 55 areas talk about how homes flood there. The three tools are free and open to anyone, and everything is in two languages.",
        "It’s still early. I don’t have jobs to show you from it yet, and I won’t pretend that I do.",
      ],
    },
    questions: [
      {
        question: "How long does a new website take to bring calls?",
        answer:
          "In a market like this, more than a few months. Google shows you more and more first, and the calls come when you’re near the top. If you need calls now, you need ads.",
      },
      {
        question: "What should an emergency business put first on its website?",
        answer: "The phone number, the hours, and the places you go to. Everything else can wait.",
      },
      {
        question: "Can I use the same text for each city?",
        answer:
          "No. People see it, and so does Google. Write what’s different: the houses, the weather, what usually goes wrong there.",
      },
    ],
    sources: [
      {
        name: "National Association of Home Builders, Foundation types in 2024",
        url: "https://eyeonhousing.org/2025/08/foundation-types-in-2024-slabs-continue-to-rise-crawl-spaces-decline/",
      },
      EPA_GUIDE,
      { name: "Flood Damage Experts, free tools", url: "https://flooddamageexperts.com/tools/" },
      live("flooddamageexperts.com"),
    ],
  },
};

/** One for each website on Work, in the same order. */
export const CASE_STUDIES: CaseStudy[] = [...WEBSITES, ...URGENT_WEBSITES].map((website) => ({
  website,
  ...WORDS[website.slug],
}));
