import type { Metadata } from "next";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import PhoneGame from "@/components/free-tools/PhoneGame";
import SchemaOrg from "@/components/global/SchemaOrg";
import Ending from "@/components/site/Ending";
import Questions from "@/components/site/Questions";
import Sources from "@/components/site/Sources";
import { getFreeToolSchema } from "@/lib/structured-data";

const PATH = "/free-tools/phone-is-ringing";
const TITLE = "The phone is ringing. What do you say?";
const DESCRIPTION =
  "Five people call your business. Choose what you say, then hear what they were thinking. A free game for anyone who answers the phone at a small business.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website" },
};

const SAY = [
  ["How much is it?", "Most are between this and this. Is it broken now, or can it wait?"],
  ["Can you just email me a price?", "Let me see it first, and I’ll write what’s included, so you can compare."],
  ["Is it cheaper somewhere else?", "Maybe. Here’s what’s in my price."],
  ["How do I know I can trust you?", "Here’s my licence number. You can check it while we’re on the phone."],
  ["When can you start?", "The first day I have is this one. Shall I write you in?"],
  ["Do you do this?", "No, but I know someone who’s good at it."],
];

const QUESTIONS = [
  {
    question: "What should I say when someone asks for a price on the phone?",
    answer:
      "Give a range you’re comfortable with, say what changes it, and ask one question about their job. If you say “it depends” and stop there, they still don’t know if they can afford you, so they call someone else.",
  },
  {
    question: "Is it OK to let the phone ring when I’m with a client?",
    answer:
      "Yes. The person in front of you comes first. Record a message that says when you call people back, for example “I call everyone back by 6”, and then do it.",
  },
  {
    question: "How fast should I call someone back?",
    answer:
      "The same day, if you can. Quo looked at 16.7 million missed calls to businesses that use its phone system, and 69% of the callers didn’t get a call back within 48 hours. So if you call back today, you’re already ahead of most.",
  },
  {
    question: "What if the caller isn’t right for me?",
    answer: "Tell them early, tell them kindly, and give them a name if you have one. They’ll remember who helped.",
  },
];

const SOURCES = [
  {
    name: "Quo, small business callback statistics: 16.7 million missed calls over three months, from businesses that use its phone system",
    url: "https://www.quo.com/blog/small-business-callback-statistics/",
    date: "2026-08-20",
  },
  {
    name: "CallRail, Why businesses can’t afford to miss calls: a survey of 1,000 US consumers",
    url: "https://www.callrail.com/blog/missed-calls-cost-businesses-more-than-ever",
    date: "2025-09-25",
  },
];

export default function PhoneIsRingingPage() {
  return (
    <div className="site">
      <PageSchema path={PATH} parents={[{ name: "Free tools", path: "/free-tools" }]} metadata={metadata} />
      <SchemaOrg data={getFreeToolSchema({ path: PATH, name: "The phone is ringing", description: DESCRIPTION })} />
      <PhoneGame />
      <section className="band band-mint">
        <div className="two two-top">
          <h2 className="display">What happens when nobody answers?</h2>
          <div>
            <p className="lead">
              Most people don’t get a call back. Quo looked at 16.7 million missed calls, and{" "}
              <a href="https://www.quo.com/blog/small-business-callback-statistics/">69% weren’t returned within 48 hours</a>.
            </p>
            <p className="lead">
              And in a survey of 1,000 people in the US,{" "}
              <a href="https://www.callrail.com/blog/missed-calls-cost-businesses-more-than-ever">82% said</a> they’ll call another
              business if you don’t answer. Both companies sell phone systems, so keep that in mind.
            </p>
          </div>
        </div>
      </section>
      <section className="band band-white">
        <h2 className="display">Keep this next to the phone.</h2>
        <dl className="say">
          {SAY.map(([they, you]) => (
            <div key={they}>
              <dt>“{they}”</dt>
              <dd>“{you}”</dd>
            </div>
          ))}
        </dl>
        <p className="after-rows">
          Change them until they sound like you. Then call your own number from another phone at 11 in the morning. What happens?
        </p>
      </section>
      <Questions className="band band-mint" items={QUESTIONS} />
      <section className="band band-slim band-white">
        <p className="after-rows">
          The callers are made up, and so are their thoughts. They’re here to help you think about yours. If your phone doesn’t ring
          at all, start with <Link href="/writing/website-nobody-calls">why nobody calls</Link>. If the people who call you are ashamed
          or afraid, read <Link href="/writing/ashamed-to-call">what to tell them first</Link>.
        </p>
      </section>
      <Sources items={SOURCES} className="band band-slim band-white" />
      <Ending />
    </div>
  );
}
