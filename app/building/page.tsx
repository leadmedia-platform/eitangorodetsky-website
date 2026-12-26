import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import { WEBSITES } from "@/lib/clients";

export const metadata: Metadata = {
  title: "Work",
  description: "Some websites I’ve built. Different people, different markets. So every website is different.",
  alternates: { canonical: "/building" },
  openGraph: { title: "Some websites I’ve built", url: "/building", type: "website" },
};

export default function WorkPage() {
  return (
    <div className="site">
      <section className="on-dark">
        <Stage
          scene="work"
          label="Small lights that form a website, then an open door, a removals truck, a candle, a snowflake, a gum tree and a microphone"
        >
          <div className="step">
            <h1 className="display display-1">Some websites I’ve built</h1>
            <p>Different people, different markets. So every website is different.</p>
          </div>
          {WEBSITES.map((site) => (
            <div key={site.name} className="step">
              <p className="step-label">{site.label}</p>
              <h2 className="display">{site.heading}</h2>
              <p>{site.text}</p>
              <a href={site.href} target="_blank" rel="noopener" className="step-shot">
                <Image {...site.image} alt={site.alt} sizes="(max-width: 820px) 92vw, 560px" />
              </a>
            </div>
          ))}
        </Stage>
      </section>
      <section className="band band-mint band-slim">
        <Link href="/writing" className="big-link">
          What I’m building with AI
        </Link>
      </section>
      <Ending />
    </div>
  );
}
