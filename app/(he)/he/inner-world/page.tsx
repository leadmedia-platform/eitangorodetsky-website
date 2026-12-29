import type { Metadata } from "next";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import Stage from "@/components/lights/Stage";
import { SHARE_IMAGE_HE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "הצד השני שלי",
  description:
    "צלילה, סאונד, קבלה ועבודת גוף. לא צריך שום דבר מזה כדי לעבוד איתי. אבל ככה למדתי להקשיב.",
  alternates: { canonical: "/he/inner-world" },
  openGraph: {
    title: "הצד השני שלי",
    url: "/he/inner-world",
    locale: "he_IL",
    type: "website",
    images: [SHARE_IMAGE_HE],
  },
};

const practices = [
  { title: "צלילה", text: "אני צולל בנשימה אחת, עד 20 מטר. אי אפשר להכריח את זה. צריך לשחרר." },
  { title: "סאונד", text: "קערות, גונגים, קול. לומדים לשמוע מה קורה בחדר." },
  { title: "קבלה", text: "אני יהודי, ולמדתי קבלה שנים. לומדים להסתכל על מה שמתחת לפני השטח." },
  { title: "עבודת גוף", text: "עברתי הכשרה בעיסוי תאילנדי. לומדים להרגיש איפה אדם מחזיק מתח." },
];

export default function HebrewInnerWorldPage() {
  return (
    <div className="site">
      <PageSchema path="/he/inner-world" parents={[{ name: "עליי", path: "/he/about" }]} lang="he" metadata={metadata} />
      <section className="on-dark">
        <Stage
          scene="innerWorld"
          className="stage-deep"
          label="אורות קטנים שיוצרים שמש מעל הים, צולל שיורד לאורך חבל, טבעות של צליל, עץ החיים וזוג ידיים"
        >
          <div className="step">
            <h1 className="display display-1">הצד השני שלי</h1>
            <p>לא צריך שום דבר מזה כדי לעבוד איתי. אבל ככה למדתי להקשיב.</p>
          </div>
          {practices.map((p) => (
            <div key={p.title} className="step">
              <h2 className="display">{p.title}</h2>
              <p>{p.text}</p>
            </div>
          ))}
        </Stage>
      </section>
      <section className="ending ending-deep on-dark">
        <Link href="/he/about">חזרה לעמוד עליי</Link>
      </section>
    </div>
  );
}
