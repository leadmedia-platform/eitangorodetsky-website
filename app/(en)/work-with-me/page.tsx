import type { Metadata } from "next";
import SchemaOrg from "@/components/global/SchemaOrg";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import Steps from "@/components/site/Steps";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { ACORN_GAME } from "@/lib/clients";
import { getFAQPageSchema, getServiceSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "You tell me which clients you want. We build everything around that. The website, the content, the ads.",
  alternates: { canonical: "/work-with-me" },
  openGraph: { title: "You tell me which clients you want", url: "/work-with-me", type: "website" },
};

const website = [
  "Full research of your niche and your competitors",
  "Personas: who your clients are, and why they come to you",
  "Your brand, your tone and your voice",
  "A full website, made to be found on Google and by AI",
];

const people = [
  { title: "Google ads", text: "For people who are searching right now." },
  { title: "Meta marketing", text: "Facebook and Instagram, so people know you and trust you." },
  { title: "Video editing", text: "You film yourself. We cut it into reels." },
  { title: "Content", text: "New pages, for what people search for." },
  {
    title: "Things people link to",
    text: "Games, tools and research that other websites want to share.",
    link: { href: ACORN_GAME, text: "See one we built for Acorn" },
  },
  { title: "Tracking", text: "What each lead cost, and what it was worth." },
];

const steps = [
  {
    title: "You talk. I listen.",
    text: "What you do, who your best clients are, and how many leads you get today.",
  },
  {
    title: "I do the research.",
    text: "Who your competitors are, what they do, and what people search for.",
  },
  { title: "We build the personas.", text: "How your clients think, and what makes them get in touch." },
  { title: "We build the website.", text: "Around the clients you want." },
  { title: "We bring people to it.", text: "Ads, videos and content, in the places your clients are." },
  { title: "We track it.", text: "Every lead: where it came from, and if it became a client." },
  { title: "We keep improving it.", text: "This is a partnership." },
];

const faqs = [
  {
    question: "I already paid for a website and it did nothing.",
    answer: "Then we start with the actual data. What comes in, from where, and which jobs you want instead.",
  },
  {
    question: "How long does it take to get leads?",
    answer: "The website takes time. Ads are faster, but they cost you, and there’s already competition there.",
  },
  {
    question: "Is AI doing all of this?",
    answer: "I have a very good AI, and it handles the execution. The conversation will be with me.",
  },
  { question: "Do I need to be on the Central Coast?", answer: "No. I work with people anywhere." },
  {
    question: "Can I change things on my website?",
    answer:
      "Tell me and we change it. For some clients I build a WhatsApp or Telegram line to the website, or a portal, so they can do it themselves.",
  },
  { question: "What if I want to stop?", answer: "You can always stop. Just give me 30 days’ notice." },
];

export default function ServicesPage() {
  return (
    <div className="site">
      <SchemaOrg data={getFAQPageSchema(faqs)} />
      {getServiceSchema([
        { title: "The website", description: `${website.join(". ")}.` },
        {
          title: "Then we bring people to it",
          description: people.map((item) => `${item.title}: ${item.text}`).join(" "),
        },
      ]).map((schema) => (
        <SchemaOrg key={schema.name} data={schema} />
      ))}
      <section className="on-dark">
        <Stage
          scene="services"
          label="Small lights that form a crowd of people, then a website, then the people arriving at it"
        >
          <div className="step">
            <h1 className="display display-1">You tell me which clients you want.</h1>
            <p>We build everything around that. The website, the content, the ads.</p>
            <div className="actions">
              <WhatsAppButton />
            </div>
          </div>
          <div className="step">
            <h2 className="display">The website</h2>
            <ul className="included">
              {website.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="step">
            <h2 className="display">Then we bring people to it</h2>
            <ul className="included">
              {people.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {item.link && (
                    <a href={item.link.href} target="_blank" rel="noopener">
                      {item.link.text}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Stage>
      </section>

      <section id="how" className="band band-mint">
        <h2 className="display">How it goes</h2>
        <Steps steps={steps} />
      </section>

      <section className="band band-white">
        <h2 className="display">Good questions</h2>
        <div className="questions">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
      <Ending />
    </div>
  );
}
