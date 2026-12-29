import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import WebsiteCards from "@/components/site/WebsiteCards";
import { URGENT_WEBSITES_HE, WEBSITES_HE } from "@/lib/clients-he";
import { SHARE_IMAGE_HE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "עבודות",
  description:
    "כמה אתרים שבניתי. אנשים שונים, שווקים שונים.",
  alternates: { canonical: "/he/building" },
  openGraph: {
    title: "כמה אתרים שבניתי",
    url: "/he/building",
    locale: "he_IL",
    type: "website",
    images: [SHARE_IMAGE_HE],
  },
};

export default function HebrewWorkPage() {
  return (
    <div className="site">
      <PageSchema path="/he/building" type="CollectionPage" items={[...WEBSITES_HE, ...URGENT_WEBSITES_HE].map((site) => ({ name: site.name, url: site.href }))} lang="he" metadata={metadata} />
      <section className="on-dark">
        <Stage
          scene="work"
          label="אורות קטנים שיוצרים אתר, אחר כך דלת פתוחה, משאית הובלות, נר, פתית שלג, עץ אקליפטוס, מיקרופון וקו הרקיע של ניו יורק"
        >
          <div className="step">
            <h1 className="display display-1">כמה אתרים שבניתי</h1>
            <p>אנשים שונים, שווקים שונים.</p>
          </div>
          {WEBSITES_HE.map((site) => (
            <div key={site.name} className="step">
              <p className="step-label">{site.label}</p>
              <h2 className="display">{site.heading}</h2>
              <p>{site.text}</p>
              <a href={site.href} target="_blank" rel="noopener" className="step-shot">
                <Image {...site.image} alt={site.alt} sizes="(max-width: 820px) 92vw, 560px" />
              </a>
            </div>
          ))}
          <div className="step">
            <p className="step-label">שירותים דחופים לבית, ערים בארצות הברית</p>
            <h2 className="display">כשזה דחוף, מתקשרים.</h2>
            <p>מזיקים, עובש, בית מוצף. אומרים מה קרה ואיפה, ומקבלים עזרה. באנגלית או בספרדית.</p>
          </div>
        </Stage>
      </section>
      <section className="band band-white">
        <WebsiteCards websites={URGENT_WEBSITES_HE} small />
      </section>
      <section className="band band-mint band-slim">
        <Link href="/he/ai" className="big-link">
          מה אני בונה עם AI
        </Link>
      </section>
      <Ending lang="he" />
    </div>
  );
}
