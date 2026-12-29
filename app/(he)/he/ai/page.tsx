import type { Metadata } from "next";
import Image from "next/image";
import PageSchema from "@/components/global/PageSchema";
import Stage from "@/components/lights/Stage";
import CommandCenter from "@/components/site/CommandCenter";
import Ending from "@/components/site/Ending";
import Steps from "@/components/site/Steps";
import { ACORN_GAME } from "@/lib/clients";
import { SHARE_IMAGE_HE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "מה אני בונה עם AI",
  description: "ה-AI עושה את הביצוע. אנשים מחליטים.",
  alternates: { canonical: "/he/ai" },
  openGraph: {
    title: "מה אני בונה עם AI",
    url: "/he/ai",
    locale: "he_IL",
    type: "website",
    images: [SHARE_IMAGE_HE],
  },
};

const work = [
  { title: "ה-AI מכין את העבודה.", text: "מודעה, עמוד, תשובה." },
  { title: "אני מסתכל עליה.", text: "אני מאשר, דוחה, או מבקש עוד." },
  { title: "ה-AI מבצע.", text: "רק אחרי שאמרתי כן." },
  { title: "התוצאה חוזרת אליי.", text: "ככה אני יודע שזה נעשה." },
];

const ideas = [
  { title: "מקשיבים.", text: "על מה אנשים מדברים השבוע, מה מדאיג אותם ומה מצחיק אותם." },
  { title: "בודקים מה מתקרב.", text: "חופש מבית הספר, משחק גדול, אפילו יום המשכורת." },
  { title: "בודקים מה כבר עובד.", text: "במשחקים, ובתחומים אחרים." },
  { title: "כותבים הרבה רעיונות.", text: "בשלב הזה אף אחד לא שופט אותם." },
  { title: "שואלים מי ישתף את זה.", text: "אם אין לנו תשובה, מוותרים על הרעיון." },
  { title: "בונים את הכי טובים.", text: "כדי שאפשר יהיה לשחק עם זה, ולא רק לקרוא על זה." },
];

const tests = [
  { title: "AI שני בודק את העבודה.", text: "לא זה שבנה אותה." },
  { title: "מנסים לשבור את זה.", text: "פרטים שגויים, טפסים ריקים, כל מה שמישהו יכול לעשות באתר." },
  { title: "בודקים בטלפון.", text: "ואחר כך במחשב." },
  { title: "זה עולה לאוויר, ובודקים שוב.", text: "רק אז זה גמור." },
];

export default function HebrewAiPage() {
  return (
    <div className="site">
      <PageSchema path="/he/ai" lang="he" metadata={metadata} />
      <section className="on-dark">
        <Stage
          scene="ai"
          label="אורות קטנים שיוצרים את הפנים של איתן, אחר כך מעגל עם אדם בתוכו, ואז מסך עם עבודה"
        >
          <div className="step">
            <h1 className="display display-1">מה אני בונה עם AI</h1>
            <p>ה-AI עושה את הביצוע. אנשים מחליטים.</p>
          </div>
          <div className="step">
            <p className="step-label">המעגל הסגור</p>
            <h2 className="display">עוקבים אחרי כל פנייה.</h2>
            <p>מאיפה היא הגיעה, כמה היא עלתה, ואם יצאה ממנה עבודה. ככה אתם יודעים איפה לשים את הכסף.</p>
          </div>
          <div className="step">
            <p className="step-label">מרכז השליטה</p>
            <h2 className="display">ככה עובדים.</h2>
            <p>כל העבודה על מסך אחד.</p>
          </div>
        </Stage>
      </section>

      <section className="band band-white">
        <CommandCenter lang="he" />
        <Steps steps={work} />
      </section>

      <section className="band band-mint">
        <p className="band-label">התהליך היצירתי</p>
        <h2 className="display">איך מגיעים לרעיונות.</h2>
        <Steps steps={ideas} />
        <div className="two example">
          <div>
            <h3>כמה תלול הרחוב שלכם?</h3>
            <p className="lead">
              Acorn עושים הובלות, אז מדדנו 7,565 רחובות. מקלידים רחוב, ורואים כמה הוא תלול.
            </p>
            <p className="lead">
              <a href={ACORN_GAME} target="_blank" rel="noopener">
                לנסות את המשחק (באנגלית)
              </a>
            </p>
          </div>
          <a href={ACORN_GAME} target="_blank" rel="noopener" className="work-shot">
            <Image
              src="/images/site/acorn-steep-street.webp"
              width={1147}
              height={717}
              alt="ציור של משאית הובלות של Acorn מטפסת ברחוב תלול"
              sizes="(max-width: 820px) 92vw, 44vw"
            />
          </a>
        </div>
      </section>

      <section className="band band-white">
        <p className="band-label">תהליך הבדיקה</p>
        <h2 className="display">קודם מנסים לשבור את זה.</h2>
        <Steps steps={tests} />
      </section>

      <section className="on-dark">
        <Stage scene="pitBoss" label="אורות קטנים שיוצרים שני קלפים וז׳יטון של קזינו">
          <div className="step">
            <p className="step-label">AI Pit Boss, לקזינו אונליין</p>
            <h2 className="display">ה-AI משגיח. אנשים מחליטים.</h2>
            <p>
              ה-Cage הוא דסק התשלומים. הוא אומר לצוות מה לעשות עם כל תשלום ולמה, ואדם מחליט.
            </p>
            <p className="step-note">דמו עובד, עם שחקנים ותשלומים מומצאים.</p>
          </div>
        </Stage>
      </section>
      <Ending lang="he" />
    </div>
  );
}
