import type { Metadata } from "next";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import SwapTest from "@/components/free-tools/SwapTest";
import SchemaOrg from "@/components/global/SchemaOrg";
import Ending from "@/components/site/Ending";
import Questions from "@/components/site/Questions";
import { getFreeToolSchema } from "@/lib/structured-data";

const PATH = "/free-tools/swap-test";
const TITLE = "Could your website be anyone’s? The swap test";
const DESCRIPTION =
  "Paste the words from your website and see which sentences could be on any other business’s page. Free, no email, and your words stay in your browser.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website" },
};

const BEFORE = [
  ["Quality plumbing you can trust", "Hot water systems, installed on the Central Coast, usually the next day"],
  ["A safe and supportive space for your journey", "You talk, I ask, and after three sessions we check if it’s helping"],
  ["Relax and unwind in our tranquil setting", "There’s no phone reception after the gate"],
  ["Tailored legal solutions for every need", "I do one thing: separations where there are kids"],
];

const QUESTIONS = [
  {
    question: "What is the swap test?",
    answer:
      "Take a sentence from your website and put another business’s name on it. If it’s still true, it doesn’t tell anyone why they should choose you. Copywriters have used versions of this test for years. This one does it for a whole page.",
  },
  {
    question: "How does it decide?",
    answer:
      "It looks for phrases that many businesses use, such as “peace of mind” or “tailored to your needs”, and for details that only you could write: numbers, names, a guest’s words, something that happened. When it can’t tell, it asks you. It’s a simple set of rules and not a judge, so if you don’t agree, tap the sentence.",
  },
  {
    question: "Is it bad to say “family owned” or “fully insured”?",
    answer:
      "No, if it’s true, and sometimes people need to know it. But it’s not enough alone. Say whose family. Put the licence number next to it.",
  },
  {
    question: "Do you keep what I paste?",
    answer: "No. The test runs in your browser. The words aren’t sent to me or to anyone else.",
  },
];

export default function SwapTestPage() {
  return (
    <div className="site">
      <PageSchema path={PATH} parents={[{ name: "Free tools", path: "/free-tools" }]} metadata={metadata} />
      <SchemaOrg data={getFreeToolSchema({ path: PATH, name: "The swap test", description: DESCRIPTION })} />
      <section className="opening on-dark swap">
        <h1 className="display display-1">Put your competitor’s name on your website.</h1>
        <p className="lead">Is it still true? Then nobody can tell you apart. Paste your words, and I’ll show you which ones are only yours.</p>
        <SwapTest />
      </section>
      <section className="band band-mint">
        <h2 className="display">What does a sentence that’s yours sound like?</h2>
        <dl className="say">
          {BEFORE.map(([any, own]) => (
            <div key={any}>
              <dt>
                <s>{any}</s>
              </dt>
              <dd>{own}</dd>
            </div>
          ))}
        </dl>
        <p className="after-rows">
          I made these up. Yours will be better, because they’re real. If you don’t know where to start,{" "}
          <Link href="/writing/write-about-yourself">answer seven questions out loud</Link> and keep your own sentences.
        </p>
      </section>
      <Questions className="band band-white" items={QUESTIONS} />
      <Ending />
    </div>
  );
}
