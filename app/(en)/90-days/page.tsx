import type { Metadata } from "next";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import SchemaOrg from "@/components/global/SchemaOrg";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { CASE_STUDIES } from "@/lib/case-studies";
import type { PictureName } from "@/lib/lights/scenes";
import { PROCESS, type ProcessStep } from "@/lib/process";
import { getFAQPageSchema, getServiceSchema } from "@/lib/structured-data";

const DESCRIPTION = "We work together for 90 days, and we rebuild how your business gets clients.";

export const metadata: Metadata = {
  title: "The 90 days",
  description: DESCRIPTION,
  alternates: { canonical: "/90-days" },
  openGraph: { title: "The 90 days", description: DESCRIPTION, url: "/90-days", type: "website" },
};

interface Week {
  step: ProcessStep;
  when: string;
  text: string;
  /** What is finished at the end of the step. */
  done: string;
  picture: PictureName;
}

const weeks: Week[] = [
  {
    step: "listen",
    when: "Week 1",
    text: "What you do, who your best clients are, and which jobs you’re sick of. We write down how many leads you get today.",
    done: "You have your starting numbers, on one page.",
    picture: "talk",
  },
  {
    step: "research",
    when: "Week 2",
    text: "Your competitors, what they do and what they don’t. What people search for in your niche.",
    done: "You see where you can win, in plain words.",
    picture: "glass",
  },
  {
    step: "personas",
    when: "Week 3",
    text: "Who your clients are, what worries them, and what makes them get in touch. You tell me if it’s really them.",
    done: "You have your personas, and we use them for everything after.",
    picture: "crowd",
  },
  {
    step: "website",
    when: "Weeks 4 to 7",
    text: "The brand book comes first: your voice, your colours, your photos. Then the pages. You see them early, and we refine.",
    done: "Your new website is live.",
    picture: "site",
  },
  {
    step: "people",
    when: "Weeks 7 to 10",
    text: "Google ads for people who are searching now. Facebook and Instagram, so people know you. You film yourself, and we cut it into reels.",
    done: "Your ads and your first videos are running.",
    picture: "arriving",
  },
  {
    step: "track",
    when: "Weeks 7 to 11",
    text: "Forms, calls and messages, all in one place. Where each lead came from, and if it became a client.",
    done: "You know what a lead costs you, and what it’s worth.",
    picture: "checks",
  },
  {
    step: "improve",
    when: "Weeks 10 to 12, and after",
    text: "We look at the numbers together. We do more of what works, and stop what doesn’t.",
    done: "You see your starting numbers beside today’s, and we decide what’s next.",
    picture: "loop",
  },
];

const have = [
  "Your personas and your research",
  "Your brand book: your voice and your look",
  "A full website, made to be found on Google and by AI",
  "Google and Meta ads, with their videos and pictures",
  "Every lead in one place, and what it cost",
  "A command center: the AI prepares the work, and a person says yes",
];

const faqs = [
  {
    question: "Who is it for?",
    answer:
      "People who are the business themselves, and already have clients. Therapists, coaches, clinics, trades. If you’re only starting, it’s too early.",
  },
  {
    question: "How many leads will I get?",
    answer: "I won’t promise you a number. We write down what you have today, and you see what changes.",
  },
  {
    question: "Who will I work with?",
    answer: "With me. The AI handles the execution, and the conversation is with me.",
  },
  {
    question: "How much of my time does it take?",
    answer: "I need you to talk, to look at things and to tell me what isn’t right. We do the rest.",
  },
  {
    question: "What happens after 90 days?",
    answer: "It keeps running, and you choose how much you want us to do.",
  },
  { question: "What if I want to stop?", answer: "You can always stop. Just give me 30 days’ notice." },
];

export default function NinetyDaysPage() {
  return (
    <div className="site">
      <PageSchema path="/90-days" parents={[{ name: "Services", path: "/work-with-me" }]} metadata={metadata} />
      <SchemaOrg data={getFAQPageSchema(faqs)} />
      <SchemaOrg
        data={
          getServiceSchema([{ title: "The 90 days", description: `${DESCRIPTION} ${have.join(". ")}.` }], {
            path: "/90-days",
          })[0]
        }
      />
      <section className="on-dark">
        <Stage
          scene={["calendar", ...weeks.map((week) => week.picture)]}
          label="Small lights that form a calendar, then two people talking, a magnifying glass, a crowd, a website, people arriving at it, a list of checks and a loop"
        >
          <div className="step">
            <h1 className="display display-1">90 days, one on one.</h1>
            <p>We work together for 90 days, and we rebuild how your business gets clients.</p>
            <div className="actions">
              <WhatsAppButton />
            </div>
          </div>
          {weeks.map((week) => (
            <div key={week.step} className="step">
              <p className="step-label">{week.when}</p>
              <h2 className="display">{PROCESS[week.step].title}</h2>
              <p>{week.text}</p>
              <p className="step-done">{week.done}</p>
            </div>
          ))}
        </Stage>
      </section>

      <section className="band band-mint">
        <div className="two two-top">
          <h2 className="display">What you have after 90 days</h2>
          <ul className="have">
            {have.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band-white">
        <h2 className="display">See the steps on real websites.</h2>
        <p className="lead">
          I built these before the 90 days had a name. Each story shows only the steps we really did.
        </p>
        <div className="rows">
          {CASE_STUDIES.map(({ website, need }) => (
            <Link key={website.slug} href={`/building/${website.slug}`}>
              <h3>{need.heading}</h3>
              <small>
                {website.name}. {website.kind}
              </small>
            </Link>
          ))}
        </div>
      </section>

      <section className="band band-mint">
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
