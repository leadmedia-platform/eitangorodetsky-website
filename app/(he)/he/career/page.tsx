import type { Metadata } from "next";
import PageSchema from "@/components/global/PageSchema";
import { SITE_NAME } from "@/lib/constants";
import { PERSON_ID } from "@/lib/structured-data";
import Ending from "@/components/site/Ending";
import { SHARE_IMAGE_HE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "איפה עבדתי",
  description:
    "15 שנה של שיווק. עסקים מקומיים, אחר כך גיימינג אונליין, ועכשיו שוב עסקים קטנים.",
  alternates: { canonical: "/he/career" },
  openGraph: {
    title: "איפה עבדתי",
    url: "/he/career",
    locale: "he_IL",
    type: "profile",
    images: [SHARE_IMAGE_HE],
  },
};

const numbers = [
  { value: "120", label: "איש בצוות הכי גדול שניהלתי" },
  { value: "100M+", label: "אירו בשנה בתקציבי שיווק" },
  { value: "20+", label: "שווקים" },
  { value: "180%", label: "צמיחה בתנועה האורגנית בחצי שנה" },
];

const jobs = [
  {
    years: "2026",
    role: "עצמאי",
    place: "סנטרל קוסט, אוסטרליה",
    text: "אתרים, שיווק ו-AI לעסקים קטנים.",
  },
  {
    years: "2025",
    role: "שנה של למידה",
    place: "בדרכים",
    text: "טיילתי, גלשתי, ובניתי מוצר AI מאפס.",
  },
  {
    years: "2023 עד 2024",
    role: "מנהל שיווק ביצועים",
    place: "TonyBet",
    text: "השקתי שישה שווקים. טלוויזיה, חסויות, חיפוש ומדיה ממומנת.",
  },
  {
    years: "2022 עד 2023",
    role: "מנהל מוצר ראשי",
    place: "Speed Media Group, מלטה",
    text: "מאות אתרים, וכמה רכישות של חברות.",
  },
  {
    years: "2018 עד 2022",
    role: "מנהל גיוס לקוחות",
    place: "Betsson Group, מלטה",
    text: "יותר מ-20 שווקים, מעל 100 מיליון אירו בשנה, וצוות של 120 איש.",
  },
  {
    years: "2016 עד 2018",
    role: "מנהל SEO",
    place: "Catena Media, מלטה",
    text: "ניהלתי את החיפוש בחברה ציבורית.",
  },
  {
    years: "2014 עד 2016",
    role: "מומחה SEO בכיר",
    // The marks keep "888" in front of "Holdings" inside a Hebrew line.
    place: "\u2066888 Holdings\u2069, ישראל",
    text: "חיפוש, באחת החברות הגדולות.",
  },
  {
    years: "2010 עד 2014",
    role: "מנהל שיווק דיגיטלי",
    place: "סוכנויות וצוותים בתוך חברות, ישראל",
    text: "עסקים מקומיים, גוגל מפות, ביקורות ופניות. שם הכול התחיל.",
  },
];

export default function HebrewCareerPage() {
  return (
    <div className="site">
      <PageSchema path="/he/career" type="ProfilePage" parents={[{ name: "עליי", path: "/he/about" }]} mainEntity={{ "@type": "Person", "@id": PERSON_ID, name: SITE_NAME }} lang="he" metadata={metadata} />
      <section className="opening on-dark">
        <h1 className="display display-1">איפה עבדתי</h1>
        <p className="lead">15 שנה של שיווק. עסקים מקומיים, אחר כך גיימינג אונליין, ועכשיו שוב עסקים קטנים.</p>
        <dl className="numbers">
          {numbers.map((n) => (
            <div key={n.value}>
              <dt>{n.label}</dt>
              <dd>
                <bdi dir="ltr">{n.value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="band band-white">
        <div className="jobs">
          {jobs.map((job) => (
            <div key={job.years}>
              <span>{job.years}</span>
              <div>
                <h2>{job.role}</h2>
                <p className="jobs-place">{job.place}</p>
                <p>{job.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="after-rows">
          הרציתי ב-SiGMA וב-MARE BALTICUM Gaming Summit. כל השאר ב
          <a href="https://linkedin.com/in/socialeitan" target="_blank" rel="noopener">
            לינקדאין
          </a>
          .
        </p>
      </section>
      <Ending lang="he" />
    </div>
  );
}
