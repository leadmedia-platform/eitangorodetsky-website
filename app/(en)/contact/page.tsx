import type { Metadata } from "next";
import Image from "next/image";
import PageSchema from "@/components/global/PageSchema";
import { ORG_ID } from "@/lib/structured-data";
import ContactForm from "@/components/contact/ContactForm";
import SocialLink from "@/components/global/SocialLink";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell me what you do, and which clients you want more of. The conversation will be with me.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Tell me what you do", url: "/contact", type: "website" },
};

export default function ContactPage() {
  return (
    <div className="site">
      <PageSchema path="/contact" type="ContactPage" mainEntity={{ "@id": ORG_ID }} metadata={metadata} />
      <section className="on-dark">
        <ContactForm />
      </section>
      <section className="band band-mint">
        <div className="two">
          <Image
            src="/images/site/eitan-sunset.webp"
            width={319}
            height={450}
            alt="Eitan smiling in a checked shirt as the sun goes down over the bush"
            className="photo aspect-[319/400] max-w-[460px] object-[50%_40%]"
            sizes="(max-width: 820px) 92vw, 460px"
          />
          <div>
            <h2 className="display">The conversation will be with me.</h2>
            <p className="inline-links">
              <a href="mailto:eitangorodetsky@gmail.com">Email me</a>
              <SocialLink href="https://linkedin.com/in/socialeitan" platform="LinkedIn">
                LinkedIn
              </SocialLink>
              <SocialLink href="https://instagram.com/eitangorodetsky" platform="Instagram">
                Instagram
              </SocialLink>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
