import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import Stage from "@/components/lights/Stage";
import CommandCenter from "@/components/site/CommandCenter";
import Ending from "@/components/site/Ending";
import Steps from "@/components/site/Steps";
import { ACORN_GAME } from "@/lib/clients";

export const metadata: Metadata = {
  title: "What I build with AI",
  description: "The AI handles the execution. People make the decisions.",
  alternates: { canonical: "/ai" },
  openGraph: { title: "What I build with AI", url: "/ai", type: "website" },
};

const work = [
  { title: "The AI prepares the work.", text: "An ad, a page, a reply." },
  { title: "I look at it.", text: "I approve it, reject it, or ask for more." },
  { title: "The AI does the job.", text: "Only after I said yes." },
  { title: "The result comes back to me.", text: "So I know it’s done." },
];

const ideas = [
  { title: "We listen.", text: "What people talk about, worry about and joke about this week." },
  { title: "We look at what’s coming up.", text: "A school holiday, a big match, even payday." },
  { title: "We look at what already works.", text: "In games, and in other industries." },
  { title: "We write down a lot of ideas.", text: "Nobody judges them yet." },
  { title: "We ask who would share it.", text: "If we can’t answer, we drop it." },
  { title: "We build the best ones.", text: "So you can play with it, not read about it." },
];

const tests = [
  { title: "A second AI checks the work.", text: "Not the one that built it." },
  { title: "We try to break it.", text: "Wrong details, empty forms, anything a visitor could do." },
  { title: "We look at it on a phone.", text: "Then on a computer." },
  { title: "It goes live, and we check it again.", text: "Then it’s done." },
];

export default function AiPage() {
  return (
    <div className="site">
      <PageSchema path="/ai" metadata={metadata} />
      <section className="on-dark">
        <Stage
          scene="ai"
          label="Small lights that form Eitan’s face, then a loop with a person inside it, then a screen with work on it"
        >
          <div className="step">
            <h1 className="display display-1">What I build with AI</h1>
            <p>The AI handles the execution. People make the decisions.</p>
          </div>
          <div className="step">
            <p className="step-label">The closed loop</p>
            <h2 className="display">We follow every lead.</h2>
            <p>Where it came from, what it cost, and if it became a job. So you know where to spend your money.</p>
          </div>
          <div className="step">
            <p className="step-label">The command center</p>
            <h2 className="display">This is how we work.</h2>
            <p>All the work is on one screen.</p>
          </div>
        </Stage>
      </section>

      <section className="band band-white">
        <CommandCenter />
        <Steps steps={work} />
      </section>

      <section className="band band-mint">
        <p className="band-label">The creative process</p>
        <h2 className="display">How we come up with ideas.</h2>
        <Steps steps={ideas} />
        <div className="two example">
          <div>
            <h3>How steep is your street?</h3>
            <p className="lead">
              Acorn moves furniture, so we measured 7,565 streets. Type in yours and see how steep it is.
            </p>
            <p className="lead">
              <a href={ACORN_GAME} target="_blank" rel="noopener">
                Try your street
              </a>
            </p>
          </div>
          <a href={ACORN_GAME} target="_blank" rel="noopener" className="work-shot">
            <Image
              src="/images/site/acorn-steep-street.webp"
              width={1147}
              height={717}
              alt="A drawing of an Acorn removals truck climbing a steep street"
              sizes="(max-width: 820px) 92vw, 44vw"
            />
          </a>
        </div>
      </section>

      <section className="band band-white">
        <p className="band-label">The testing process</p>
        <h2 className="display">We try to break it first.</h2>
        <Steps steps={tests} />
        <p className="after-rows">
          <Link href="/ai-check" className="big-link">
            I can check yours too
          </Link>
        </p>
      </section>

      <section className="on-dark">
        <Stage scene="pitBoss" label="Small lights that form two playing cards and a casino chip">
          <div className="step">
            <p className="step-label">AI Pit Boss, for online casinos</p>
            <h2 className="display">AI watches the floor. People make the calls.</h2>
            <p>
              The Cage is the payments desk. It tells the team what to do with each payment and why, and a person
              decides.
            </p>
            <p className="step-note">A working demo, with made-up players and payments.</p>
          </div>
        </Stage>
      </section>
      <Ending />
    </div>
  );
}
