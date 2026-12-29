import type { Metadata } from "next";
import Link from "next/link";
import WhatDoYouOwn from "@/components/free-tools/WhatDoYouOwn";
import PageSchema from "@/components/global/PageSchema";
import SchemaOrg from "@/components/global/SchemaOrg";
import Ending from "@/components/site/Ending";
import Questions from "@/components/site/Questions";
import { THINGS } from "@/lib/free-tools/own";
import { getFreeToolSchema } from "@/lib/structured-data";

const PATH = "/free-tools/what-do-you-own";
const TITLE = "Do you own your website, or does your agency?";
const DESCRIPTION =
  "Seven questions about your domain, website, Google accounts and phone number. Then an email to your agency, ready to send, asking for what’s missing. Free.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website" },
};

const QUESTIONS = [
  {
    question: "Who should own my website, me or my agency?",
    answer:
      "You. They can build it, host it and look after it, but the address should be in your name, and you should have an admin login. The same goes for your Google accounts. Add them as people who can work there, so you can also remove them.",
  },
  {
    question: "Will they be offended if I ask?",
    answer:
      "Good ones won’t. You’re not saying that you’re leaving, you’re asking where your things are. If they don’t want to tell you, that’s also an answer.",
  },
  {
    question: "What if they say no?",
    answer:
      "Ask them to show you where it says so in the contract. Then start with what you can do without them: correct the name on a .au address, ask Google for your Business Profile, and copy the words and photos from your website. If they still hold something you can’t replace, talk to a lawyer before you stop paying.",
  },
  {
    question: "What if one person built it and I can’t find them?",
    answer:
      "Look in your email and your bank statements for yearly payments. They show which company holds your address and which one hosts the website. Call those companies, tell them it’s your business, and ask what they need from you to prove it.",
  },
  {
    question: "Do you keep my answers?",
    answer:
      "No. The email is written in your browser, and the names you type aren’t sent to me or to anyone else. I can only see that someone started the test, finished it or shared it.",
  },
];

export default function WhatDoYouOwnPage() {
  return (
    <div className="site">
      <PageSchema path={PATH} parents={[{ name: "Free tools", path: "/free-tools" }]} metadata={metadata} />
      <SchemaOrg data={getFreeToolSchema({ path: PATH, name: "What do you own?", description: DESCRIPTION })} />
      <WhatDoYouOwn />
      <section className="band band-mint">
        <h2 className="display">The seven things, and how to check each one</h2>
        <dl className="say own-say">
          {THINGS.map((t) => (
            <div key={t.id}>
              <dt>{t.name}</dt>
              <dd>{t.check}</dd>
            </div>
          ))}
        </dl>
        <p className="after-rows">
          Ask me the same question. With me, you keep everything: the domain, the website, the Google accounts. And if you’re choosing
          someone new, here’s <Link href="/writing/choose-an-agency">what to ask them first</Link>.
        </p>
      </section>
      <Questions className="band band-white" items={QUESTIONS} />
      <Ending />
    </div>
  );
}
