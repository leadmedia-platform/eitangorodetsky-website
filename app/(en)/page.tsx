import type { Metadata } from "next";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import Stage from "@/components/lights/Stage";
import FaceToPhoto from "@/components/lights/FaceToPhoto";
import WebsiteCards from "@/components/site/WebsiteCards";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { WEBSITES } from "@/lib/clients";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
};

export default function Home() {
  return (
    <div className="site">
      <PageSchema path="/" metadata={metadata} />
      <section className="on-dark">
        <Stage
          scene="home"
          label="Thousands of small lights that form Eitan’s face, then ripples on water, then a website, then a night sky"
        >
          <div className="step">
            <h1 className="display display-1">Which clients do you actually want?</h1>
            <p>
              I’m Eitan. I build your website and run your marketing to bring you those clients. You see what each one
              costs you.
            </p>
            <div className="actions">
              <WhatsAppButton />
            </div>
            <p className="step-note">That’s my AI. It handles the execution. The conversation will be with me.</p>
          </div>
          <div className="step">
            <h2 className="display">First, I listen.</h2>
            <p>What do you do? Which jobs do you want more of? What is each one worth to you?</p>
          </div>
          <div className="step">
            <h2 className="display">Then we build it.</h2>
            <p>People need to know who you are. So the website shows that, to the people you want to reach.</p>
          </div>
          <div className="step">
            <h2 className="display">We track everything.</h2>
            <p>Where each lead came from, what it cost, and if it became a client. Then we make it better.</p>
          </div>
        </Stage>
      </section>

      <section className="band band-mint">
        <h2 className="display">Some websites I’ve built</h2>
        <WebsiteCards websites={WEBSITES.slice(0, 4)} caseStudies />
        <p className="works-more">
          <Link href="/building" className="big-link">
            See all the websites
          </Link>
        </p>
      </section>

      <section className="partner on-dark">
        <div className="partner-words">
          <h2 className="display">This is a partnership.</h2>
          <p className="lead">
            It’s going to take time, and I’m not making you any false promises. Tell me what you do.
          </p>
          <div className="actions">
            <WhatsAppButton />
            <Link href="/contact">Or use the contact form</Link>
          </div>
        </div>
        <FaceToPhoto />
      </section>
    </div>
  );
}
