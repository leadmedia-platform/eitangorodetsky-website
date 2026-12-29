import type { Metadata } from "next";
import PageSchema from "@/components/global/PageSchema";
import SchemaOrg from "@/components/global/SchemaOrg";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import Steps from "@/components/site/Steps";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { getFAQPageSchema, getServiceSchema } from "@/lib/structured-data";

const PATH = "/ai-check";
const DESCRIPTION =
  "I check your chatbot, your automations and your AI tools, and tell you what to fix first. One fixed price.";

export const metadata: Metadata = {
  title: "AI and automation check",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: "Is your AI really doing its job?", description: DESCRIPTION, url: PATH, type: "website" },
};

const found = [
  {
    number: "32 of 121",
    text: "leads in two weeks took more than half an hour to reach us. The slowest took almost a day. Now a second check looks for missed ones every 20 minutes.",
  },
  { number: "5 months", text: "since some jobs had done any real work. One of the runs still said “success”." },
  {
    number: "A$4 a day",
    text: "was the limit on one kind of AI work. Going over it only sent a warning. The spending didn’t stop.",
  },
];

const checks = [
  { title: "Is it running?", text: "When each one last did real work, not when it last said “success”." },
  { title: "Are you losing leads?", text: "I send a test lead through and follow it until a person sees it." },
  { title: "Does anybody know when it stops?", text: "Who gets told, how fast, and if they actually read it." },
  { title: "What does it cost?", text: "Every subscription and AI bill, next to what it does for you." },
  { title: "Should you keep it?", text: "Some of it is worth fixing. Some of it you should just switch off." },
];

const steps = [
  { title: "You talk. I listen.", text: "What you have running, who built it, and what it’s supposed to do." },
  {
    title: "You let me look.",
    text: "I don’t change anything. The only thing I add is the test lead, and I tell you before I send it.",
  },
  {
    title: "I check it.",
    text: "Up to ten automations or AI tools, within a week of getting access. My AI helps me look. I check what it finds.",
  },
  { title: "You get one list.", text: "What’s broken, what it costs you, and what to fix first. In plain words." },
  {
    title: "We go through it together.",
    text: "One hour, you and me. Then you decide. Fix it yourself, give the list to whoever built it, or we do it together.",
  },
];

const faqs = [
  { question: "What if everything is fine?", answer: "Then I tell you it’s fine, and I show you how I know." },
  {
    question: "I don’t know how any of it works.",
    answer: "It’s not a problem. Tell me what it’s supposed to do, and I’ll find the rest.",
  },
  { question: "Do you fix it too?", answer: "If you want. That’s a separate price, and you see it before we start." },
  {
    question: "Is this a security test?",
    answer: "No. If I see an old login that’s still open I’ll tell you, but a security test is a different job.",
  },
];

export default function AiCheckPage() {
  return (
    <div className="site">
      <PageSchema path={PATH} parents={[{ name: "Services", path: "/work-with-me" }]} metadata={metadata} />
      <SchemaOrg data={getFAQPageSchema(faqs)} />
      <SchemaOrg data={getServiceSchema([{ title: "AI and automation check", description: DESCRIPTION }], { path: PATH })[0]} />
      <section className="on-dark">
        <Stage scene={["plug"]} label="Small lights that form a power plug, in amber, just out of its socket">
          <div className="step">
            <h1 className="display display-1">Is your AI really doing its job?</h1>
            <p>
              A chatbot, some automations, maybe an agent. Somebody set them up, and nobody looked again. I check all of
              it and tell you what to fix first.
            </p>
            <p className="step-note">One fixed price. You know it before we start.</p>
            <div className="actions">
              <WhatsAppButton />
            </div>
          </div>
        </Stage>
      </section>

      <section className="band on-dark band-night">
        <h2 className="display">I checked my own first.</h2>
        <p className="lead">
          In December 2026 I checked the system that runs my websites and marketing. It looked fine. It wasn’t.
        </p>
        <div className="found">
          {found.map((item) => (
            <p key={item.number}>
              <strong>{item.number}</strong> {item.text}
            </p>
          ))}
        </div>
      </section>

      <section className="band band-white">
        <h2 className="display">What I check</h2>
        <Steps steps={checks} />
      </section>

      <section className="band band-mint">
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
