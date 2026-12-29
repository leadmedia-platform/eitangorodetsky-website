import type { Metadata } from "next";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import Stage from "@/components/lights/Stage";
import FaceToPhoto from "@/components/lights/FaceToPhoto";
import WebsiteCards from "@/components/site/WebsiteCards";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { WEBSITES_HE } from "@/lib/clients-he";
import { SITE_DESCRIPTION_HE, SITE_TITLE_HE } from "@/lib/constants";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE_HE },
  description: SITE_DESCRIPTION_HE,
  alternates: { canonical: "/he" },
};

export default function HebrewHome() {
  return (
    <div className="site">
      <PageSchema path="/he" lang="he" metadata={metadata} />
      <section className="on-dark">
        <Stage
          scene="home"
          label="אלפי אורות קטנים שיוצרים את הפנים של איתן, אחר כך אדוות על מים, אחר כך אתר, ואז שמי לילה"
        >
          <div className="step">
            <h1 className="display display-1">איזה לקוחות אתם באמת רוצים?</h1>
            <p>
              אני איתן. אני בונה לכם אתר ועושה לכם את השיווק, כדי להביא בדיוק את הלקוחות האלה. ואתם רואים כמה עלה לכם
              כל אחד מהם.
            </p>
            <div className="actions">
              <WhatsAppButton lang="he" />
            </div>
            <p className="step-note">זה ה-AI שלי. הביצוע עליו. השיחה היא איתי.</p>
          </div>
          <div className="step">
            <h2 className="display">קודם כל, אני מקשיב.</h2>
            <p>מה אתם עושים? מאיזה עבודות אתם רוצים עוד? וכמה כל אחת מהן שווה לכם?</p>
          </div>
          <div className="step">
            <h2 className="display">אחר כך בונים.</h2>
            <p>אנשים צריכים לדעת מי אתם. אז זה מה שהאתר מראה, לאנשים שאתם רוצים להגיע אליהם.</p>
          </div>
          <div className="step">
            <h2 className="display">עוקבים אחרי הכול.</h2>
            <p>מאיפה הגיעה כל פנייה, כמה היא עלתה, ואם יצא ממנה לקוח. ואז משפרים.</p>
          </div>
        </Stage>
      </section>

      <section className="band band-mint">
        <h2 className="display">כמה אתרים שבניתי</h2>
        <WebsiteCards websites={WEBSITES_HE.slice(0, 4)} />
        <p className="works-more">
          <Link href="/he/building" className="big-link">
            לכל האתרים
          </Link>
        </p>
      </section>

      <section className="partner on-dark">
        <div className="partner-words">
          <h2 className="display">זאת שותפות.</h2>
          <p className="lead">זה ייקח זמן, ואני לא מבטיח הבטחות שווא. ספרו לי מה אתם עושים.</p>
          <div className="actions">
            <WhatsAppButton lang="he" />
            <Link href="/he/contact">או דרך הטופס</Link>
          </div>
        </div>
        <FaceToPhoto label="הפנים של איתן באורות קטנים, שהופכות לתמונה שלו מחייך" />
      </section>
    </div>
  );
}
