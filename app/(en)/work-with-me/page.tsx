import type { Metadata } from "next";
import SchemaOrg from "@/components/global/SchemaOrg";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import WhatsAppButton from "@/components/site/WhatsAppButton";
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
  "Your brand, your tone and your voice",
  "A full website, made to be found on Google and by AI",
];

const monthly = [
  "New content",
  "Google and Meta ads",
  "New ways to bring you traffic",
  "What each lead cost, and what it was worth",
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
  { title: "We build it.", text: "The website, around the clients you want." },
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

function Included({ items }: { items: string[] }) {
  return (
    <ul className="included">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function ServicesPage() {
  return (
    <div className="site">
      <SchemaOrg data={getFAQPageSchema(faqs)} />
      {getServiceSchema([
        { title: "The website", description: `${website.join(". ")}.` },
        { title: "Every month after that", description: `${monthly.join(". ")}.` },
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
            <Included items={website} />
          </div>
          <div className="step">
            <h2 className="display">Every month after that</h2>
            <Included items={monthly} />
          </div>
        </Stage>
      </section>

      <section id="how" className="band band-mint">
        <h2 className="display">How it goes</h2>
        <div className="how">
          {steps.map((step) => (
            <div key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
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
