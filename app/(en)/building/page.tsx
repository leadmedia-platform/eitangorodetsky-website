import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import { SITE_URL } from "@/lib/constants";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import WebsiteCards from "@/components/site/WebsiteCards";
import { URGENT_WEBSITES, WEBSITES } from "@/lib/clients";

export const metadata: Metadata = {
  title: "Work",
  description: "Some websites I’ve built. Different people, different markets.",
  alternates: { canonical: "/building" },
  openGraph: { title: "Some websites I’ve built", url: "/building", type: "website" },
};

export default function WorkPage() {
  return (
    <div className="site">
      <PageSchema path="/building" type="CollectionPage" items={[...WEBSITES, ...URGENT_WEBSITES].map((site) => ({ name: site.name, url: `${SITE_URL}/building/${site.slug}` }))} metadata={metadata} />
      <section className="on-dark">
        <Stage
          scene="work"
          label="Small lights that form a website, then an open door, a removals truck, a candle, a snowflake, a gum tree, a microphone and the New York skyline"
        >
          <div className="step">
            <h1 className="display display-1">Some websites I’ve built</h1>
            <p>Different people, different markets.</p>
          </div>
          {WEBSITES.map((site) => (
            <div key={site.name} className="step">
              <p className="step-label">{site.label}</p>
              <h2 className="display">{site.heading}</h2>
              <p>{site.text}</p>
              <a href={site.href} target="_blank" rel="noopener" className="step-shot">
                <Image {...site.image} alt={site.alt} sizes="(max-width: 820px) 92vw, 560px" />
              </a>
              <p>
                <Link href={`/building/${site.slug}`} aria-label={`How we did it: ${site.name}`}>
                  How we did it
                </Link>
              </p>
            </div>
          ))}
          <div className="step">
            <p className="step-label">Urgent home services, American cities</p>
            <h2 className="display">When it’s urgent, people call.</h2>
            <p>
              Pests, mold, a flooded house. You say what happened and where you are, and you get help. In English or in
              Spanish.
            </p>
          </div>
        </Stage>
      </section>
      <section className="band band-white">
        <WebsiteCards websites={URGENT_WEBSITES} small caseStudies />
      </section>
      <section className="band band-mint band-slim">
        <Link href="/ai" className="big-link">
          What I build with AI
        </Link>
      </section>
      <Ending />
    </div>
  );
}
