import type { Metadata } from "next";
import PageSchema from "@/components/global/PageSchema";
import SchemaOrg from "@/components/global/SchemaOrg";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import Steps from "@/components/site/Steps";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { ACORN_GAME } from "@/lib/clients";
import { getFAQPageSchema, getServiceSchema } from "@/lib/structured-data";
import { SHARE_IMAGE_HE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "שירותים",
  description:
    "אתם אומרים לי איזה לקוחות אתם רוצים, וסביב זה בונים הכול. האתר, התוכן, הפרסום.",
  alternates: { canonical: "/he/work-with-me" },
  openGraph: {
    title: "אתם אומרים לי איזה לקוחות אתם רוצים",
    url: "/he/work-with-me",
    locale: "he_IL",
    type: "website",
    images: [SHARE_IMAGE_HE],
  },
};

const website = [
  "מחקר מלא של התחום שלכם ושל המתחרים",
  "פרסונות: מי הלקוחות שלכם, ולמה הם באים אליכם",
  "המותג, הטון והקול שלכם",
  "אתר מלא, שבנוי כדי שימצאו אתכם בגוגל וב-AI",
];

const people = [
  { title: "פרסום בגוגל", text: "לאנשים שמחפשים עכשיו." },
  { title: "שיווק במטא", text: "פייסבוק ואינסטגרם, כדי שיכירו אתכם ויסמכו עליכם." },
  { title: "עריכת וידאו", text: "אתם מצלמים את עצמכם. אנחנו חותכים את זה לרילז." },
  { title: "תוכן", text: "עמודים חדשים, על מה שאנשים מחפשים." },
  {
    title: "דברים שאתרים אחרים מקשרים אליהם",
    text: "משחקים, כלים ומחקרים שאתרים אחרים רוצים לשתף.",
    link: { href: ACORN_GAME, text: "משחק שבנינו ל-Acorn (באנגלית)" },
  },
  { title: "מעקב", text: "כמה עלתה כל פנייה, וכמה היא הייתה שווה." },
];

const steps = [
  {
    title: "אתם מדברים. אני מקשיב.",
    text: "מה אתם עושים, מי הלקוחות הכי טובים שלכם, וכמה פניות אתם מקבלים היום.",
  },
  { title: "אני עושה את המחקר.", text: "מי המתחרים שלכם, מה הם עושים, ומה אנשים מחפשים." },
  { title: "בונים את הפרסונות.", text: "איך הלקוחות שלכם חושבים, ומה גורם להם ליצור קשר." },
  { title: "בונים את האתר.", text: "סביב הלקוחות שאתם רוצים." },
  { title: "מביאים אליו אנשים.", text: "פרסום, סרטונים ותוכן, במקומות שהלקוחות שלכם נמצאים בהם." },
  { title: "עוקבים.", text: "אחרי כל פנייה: מאיפה היא הגיעה, ואם יצא ממנה לקוח." },
  { title: "וממשיכים לשפר.", text: "זאת שותפות." },
];

const faqs = [
  {
    question: "כבר שילמתי על אתר והוא לא הביא כלום.",
    answer: "אז מתחילים מהנתונים. מה נכנס, מאיפה, ואיזה עבודות אתם רוצים במקום.",
  },
  {
    question: "כמה זמן לוקח עד שמגיעות פניות?",
    answer: "לאתר לוקח זמן. פרסום עובד מהר יותר, אבל הוא עולה כסף, וכבר יש שם תחרות.",
  },
  { question: "ה-AI עושה את הכול?", answer: "יש לי AI טוב מאוד, והביצוע עליו. השיחה היא איתי." },
  { question: "צריך להיות באוסטרליה?", answer: "לא. אני עובד עם אנשים מכל מקום." },
  {
    question: "אפשר לשנות דברים באתר?",
    answer:
      "תגידו לי, ומשנים. לחלק מהלקוחות אני בונה קו וואטסאפ או טלגרם שמחובר לאתר, או פורטל, ואז הם יכולים לשנות לבד.",
  },
  { question: "ומה אם ארצה להפסיק?", answer: "תמיד אפשר להפסיק. רק תודיעו לי 30 יום מראש." },
];

export default function HebrewServicesPage() {
  return (
    <div className="site">
      <PageSchema path="/he/work-with-me" lang="he" metadata={metadata} />
      <SchemaOrg data={getFAQPageSchema(faqs, "he")} />
      {getServiceSchema([
        { title: "האתר", description: `${website.join(". ")}.` },
        {
          title: "ואז מביאים אליו אנשים",
          description: people.map((item) => `${item.title}: ${item.text}`).join(" "),
        },
      ], { path: "/he/work-with-me", lang: "he" }).map((schema) => (
        <SchemaOrg key={schema.name} data={schema} />
      ))}
      <section className="on-dark">
        <Stage
          scene="services"
          label="אורות קטנים שיוצרים קהל של אנשים, אחר כך אתר, ואז האנשים מגיעים אליו"
        >
          <div className="step">
            <h1 className="display display-1">אתם אומרים לי איזה לקוחות אתם רוצים.</h1>
            <p>וסביב זה בונים הכול. האתר, התוכן, הפרסום.</p>
            <div className="actions">
              <WhatsAppButton lang="he" />
            </div>
          </div>
          <div className="step">
            <h2 className="display">האתר</h2>
            <ul className="included">
              {website.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="step">
            <h2 className="display">ואז מביאים אליו אנשים</h2>
            <ul className="included">
              {people.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {item.link && (
                    <a href={item.link.href} target="_blank" rel="noopener">
                      {item.link.text}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Stage>
      </section>

      <section id="how" className="band band-mint">
        <h2 className="display">איך זה עובד</h2>
        <Steps steps={steps} />
      </section>

      <section className="band band-white">
        <h2 className="display">שאלות טובות</h2>
        <div className="questions">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
      <Ending lang="he" />
    </div>
  );
}
