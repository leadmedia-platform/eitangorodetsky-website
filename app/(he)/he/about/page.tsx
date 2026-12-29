import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import { getFullPersonSchema } from "@/lib/structured-data";
import { SHARE_IMAGE_HE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "עליי",
  description:
    "אני איתן. עשיתי שיווק מכל הצדדים: עסקים מקומיים, ואז צוות של 120 איש. היום אני עושה את זה לעסקים קטנים.",
  alternates: { canonical: "/he/about" },
  openGraph: {
    title: "עשיתי שיווק מכל הצדדים",
    url: "/he/about",
    locale: "he_IL",
    type: "profile",
    images: [SHARE_IMAGE_HE],
  },
};

export default function HebrewAboutPage() {
  return (
    <div className="site">
      <PageSchema path="/he/about" type="ProfilePage" mainEntity={getFullPersonSchema()} lang="he" metadata={metadata} />
      <section className="on-dark">
        <Stage
          scene="about"
          label="אורות קטנים שיוצרים גלובוס, אחר כך סיכה על מפה, אחר כך 120 אנשים, ואז שני אנשים זה לצד זה"
        >
          <div className="step">
            <h1 className="display display-1">עשיתי שיווק מכל הצדדים.</h1>
            <p>היום אני עושה את זה לעסקים קטנים.</p>
          </div>
          <div className="step">
            <h2 className="display">התחלתי עם עסקים מקומיים.</h2>
            <p>לפני בערך 15 שנה. גוגל מפות, ביקורות, פניות, איך לגרום לטלפון לצלצל. פעם גם ניהלתי חברת הדברה, אז אני מכיר את העולם הזה מבפנים.</p>
          </div>
          <div className="step">
            <h2 className="display">ואז זה נהיה גדול מאוד.</h2>
            <p>ניהלתי 120 איש, שעבדו עם יותר מ-15 צוותים במדינות שונות. טלוויזיה, רדיו, קריאייטיב, פרסום, מחקר. שם למדתי את כל המעגל.</p>
          </div>
          <div className="step">
            <h2 className="display">עכשיו אני עובד איתכם.</h2>
            <p>אתם מקבלים את כל הניסיון הזה, ו-AI טוב מאוד שעושה את הביצוע.</p>
          </div>
        </Stage>
      </section>

      <section className="band band-white">
        <div className="two">
          <div>
            <h2 className="display">אני צריך להבין אתכם.</h2>
            <p className="lead">מי אתם, ובאיזה עולם אתם עובדים. השוק שלכם, המתחרים, ובשביל מה אנשים באים אליכם.</p>
            <p className="lead">הרבה בעלי עסקים הלכו לסוכנויות יקרות ונכוו. אני רוצה לעזור לאנשים לגדול, ולעשות את זה בדרך טובה.</p>
          </div>
          <Image
            src="/images/site/eitan-trees.webp"
            width={360}
            height={480}
            alt="איתן יחף בבגדי פשתן לבנים, מתחת לעצים גדולים על שפת הים, מסתכל הצידה"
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
            alt="איתן מצמצם עיניים מול שמש הבוקר, עם גלים וחול מאחור"
            className="photo aspect-square object-[50%_60%]"
            sizes="(max-width: 820px) 55vw, 52vw"
          />
          <Image
            src="/images/site/eitan-camp.webp"
            width={664}
            height={1182}
            alt="איתן מחייך ומבשל בחוץ, עם טבע מאחור"
            className="photo aspect-[4/5] object-[60%_50%]"
            sizes="(max-width: 820px) 40vw, 37vw"
          />
        </div>
        <div className="rows">
          <Link href="/he/ai">
            <h3>מה אני בונה עם AI</h3>
          </Link>
          <Link href="/he/career">
            <h3>איפה עבדתי</h3>
          </Link>
          <Link href="/he/inner-world">
            <h3>מה אני עושה כשאני לא עובד</h3>
          </Link>
          <Link href="/he/contact">
            <h3>רוצים שאבוא להרצות? כתבו לי.</h3>
          </Link>
        </div>
      </section>
      <Ending lang="he" />
    </div>
  );
}
