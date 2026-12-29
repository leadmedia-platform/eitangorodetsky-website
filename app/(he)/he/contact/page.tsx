import type { Metadata } from "next";
import Image from "next/image";
import PageSchema from "@/components/global/PageSchema";
import { ORG_ID } from "@/lib/structured-data";
import ContactForm from "@/components/contact/ContactForm";
import SocialLink from "@/components/global/SocialLink";
import { SHARE_IMAGE_HE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "דברו איתי",
  description:
    "ספרו לי מה אתם עושים, ומאיזה לקוחות אתם רוצים עוד. השיחה היא איתי.",
  alternates: { canonical: "/he/contact" },
  openGraph: {
    title: "ספרו לי מה אתם עושים",
    url: "/he/contact",
    locale: "he_IL",
    type: "website",
    images: [SHARE_IMAGE_HE],
  },
};

export default function HebrewContactPage() {
  return (
    <div className="site">
      <PageSchema path="/he/contact" type="ContactPage" mainEntity={{ "@id": ORG_ID }} lang="he" metadata={metadata} />
      <section className="on-dark">
        <ContactForm lang="he" />
      </section>
      <section className="band band-mint">
        <div className="two">
          <Image
            src="/images/site/eitan-sunset.webp"
            width={319}
            height={450}
            alt="איתן מחייך בחולצה משובצת, והשמש שוקעת מאחור"
            className="photo aspect-[319/400] max-w-[460px] object-[50%_40%]"
            sizes="(max-width: 820px) 92vw, 460px"
          />
          <div>
            <h2 className="display">השיחה היא איתי.</h2>
            <p className="inline-links">
              <a href="mailto:eitangorodetsky@gmail.com">כתבו לי מייל</a>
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
