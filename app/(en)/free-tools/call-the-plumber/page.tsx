import type { Metadata } from "next";
import Link from "next/link";
import Flood from "@/components/free-tools/Flood";
import PageSchema from "@/components/global/PageSchema";
import SchemaOrg from "@/components/global/SchemaOrg";
import Ending from "@/components/site/Ending";
import Questions from "@/components/site/Questions";
import { getFreeToolSchema } from "@/lib/structured-data";

const PATH = "/free-tools/call-the-plumber";
const TITLE = "Your toilet is overflowing. Find the plumber’s number";
const DESCRIPTION =
  "A game about a terrible website. The water is rising, and the plumber’s phone number is in there somewhere. Can you find it in two minutes?";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website" },
};

const QUESTIONS = [
  {
    question: "Where should my phone number be?",
    answer:
      "At the top of every page, as text people can tap, and again wherever they decide. If you can’t answer in the day, write when you call people back. A picture of a number can’t be tapped, so don’t use one.",
  },
  {
    question: "How do I test my own website?",
    answer:
      "Give your phone to someone who has never seen it. Say “you need me now, call me”, and count. Don’t help. If they scroll, look around or ask you something, you’ve found what to fix.",
  },
  {
    question: "Do I need a contact form?",
    answer:
      "It’s good for people who can’t talk right now, or don’t want to. Keep it to a name, a number and what happened. And put your number next to it, for the ones who can’t wait.",
  },
  {
    question: "What do I do if my toilet really is overflowing?",
    answer:
      "Turn the small tap behind it to the right until it stops. If there isn’t one, or it’s stuck, turn off the water for the whole house, usually near the meter. Then call a plumber, a real one.",
  },
];

export default function CallThePlumberPage() {
  return (
    <div className="site">
      <PageSchema path={PATH} parents={[{ name: "Free tools", path: "/free-tools" }]} metadata={metadata} />
      <SchemaOrg data={getFreeToolSchema({ path: PATH, name: "Call the plumber", description: DESCRIPTION })} />
      <Flood />
      <section className="band band-mint">
        <div className="two two-top">
          <h2 className="display">Could someone with wet feet use your website?</h2>
          <div>
            <p className="lead">
              Dave isn’t real, and nobody’s website is this bad. But most of these things are on real ones, one or two at a time. And the
              person looking at yours may be in a hurry, or upset, or holding a baby.
            </p>
            <p className="lead">
              In a survey of 1,000 people in the US,{" "}
              <a href="https://www.callrail.com/blog/missed-calls-cost-businesses-more-than-ever">82% said</a> they’ll call another business if
              you don’t answer. The company that asked them sells phone systems, so keep that in mind.
            </p>
          </div>
        </div>
      </section>
      <Questions className="band band-white" items={QUESTIONS} />
      <section className="band band-slim band-mint">
        <p className="after-rows">
          When they do call, <Link href="/free-tools/phone-is-ringing">what do you say?</Link> And if your site looks fine but nobody calls,
          start with <Link href="/writing/website-nobody-calls">these reasons</Link>.
        </p>
      </section>
      <Ending />
    </div>
  );
}
