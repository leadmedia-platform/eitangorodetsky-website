import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import { getFullPersonSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "I’m Eitan. I’ve done marketing from every side: local businesses, then a team of 120 people. Now I do it for small businesses.",
  alternates: { canonical: "/about" },
  openGraph: { title: "I’ve done marketing from every side", url: "/about", type: "profile" },
};

export default function AboutPage() {
  return (
    <div className="site">
      <PageSchema path="/about" type="ProfilePage" mainEntity={getFullPersonSchema()} metadata={metadata} />
      <section className="on-dark">
        <Stage
          scene="about"
          label="Small lights that form a globe, then a map pin, then 120 people, then two people side by side"
        >
          <div className="step">
            <h1 className="display display-1">I’ve done marketing from every side.</h1>
            <p>Now I do it for small businesses.</p>
          </div>
          <div className="step">
            <h2 className="display">I started with local businesses.</h2>
            <p>
              About 15 years ago. Google Maps, reviews, leads, how to get the phone to ring. I also used to run a pest
              control company, so I know local services from the inside.
            </p>
          </div>
          <div className="step">
            <h2 className="display">Then it got very big.</h2>
            <p>
              I led 120 people, working for more than 15 country teams. TV, radio, creative, ads, research. I learned
              the full loop.
            </p>
          </div>
          <div className="step">
            <h2 className="display">Now I work with you.</h2>
            <p>You get all of that experience, and a very good AI that handles the execution.</p>
          </div>
        </Stage>
      </section>

      <section className="band band-white">
        <div className="two">
          <div>
            <h2 className="display">I need to get you.</h2>
            <p className="lead">
              Who you are, and the world you work in. Your market, your competitors, what people come to you for.
            </p>
            <p className="lead">
              A lot of business owners went to expensive agencies and got burned. I want to help people grow, and do it
              in a good way.
            </p>
          </div>
          <Image
            src="/images/site/eitan-trees.webp"
            width={360}
            height={480}
            alt="Eitan barefoot in white linen under big trees at the edge of a beach, looking away"
            className="photo aspect-[4/5] object-[50%_60%]"
            sizes="(max-width: 820px) 92vw, 44vw"
          />
        </div>
      </section>

      <section className="band band-mint">
        <div className="photos">
          <Image
            src="/images/site/eitan-beach.webp"
            width={664}
            height={1182}
            alt="Eitan squinting into the morning sun, with surf and sand behind"
            className="photo aspect-square object-[50%_60%]"
            sizes="(max-width: 820px) 55vw, 52vw"
          />
          <Image
            src="/images/site/eitan-camp.webp"
            width={664}
            height={1182}
            alt="Eitan smiling while cooking outdoors, bush behind"
            className="photo aspect-[4/5] object-[60%_50%]"
            sizes="(max-width: 820px) 40vw, 37vw"
          />
        </div>
        <div className="rows">
          <Link href="/ai">
            <h3>What I build with AI</h3>
          </Link>
          <Link href="/career">
            <h3>Where I’ve worked</h3>
          </Link>
          <Link href="/inner-world">
            <h3>What I do when I’m not working</h3>
          </Link>
          <Link href="/contact">
            <h3>Want me to speak? Message me.</h3>
          </Link>
        </div>
      </section>
      <Ending />
    </div>
  );
}
