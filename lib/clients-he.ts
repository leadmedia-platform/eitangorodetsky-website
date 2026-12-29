import { URGENT_WEBSITES, WEBSITES, type Website, type WebsiteCard } from "./clients";

type Words = Partial<Pick<Website, "name">> & Omit<Website, "name" | "slug" | "href" | "image">;
type CardWords = Pick<WebsiteCard, "alt" | "kind" | "short">;

const WORDS: Record<string, Words> = {
  "Aviad Tendler": {
    name: "אביעד טנדלר",
    alt: "דף הבית של אביעד טנדלר: תמונה בשחור-לבן ליד כותרת גדולה בעברית",
    kind: "גמילה מהתמכרויות",
    short: "בלי שיפוטיות. הסיפור שלו, כדי שלאנשים יהיה קל להיפתח.",
    label: "אביעד טנדלר, גמילה מהתמכרויות, ישראל",
    heading: "בלי שיפוטיות.",
    text: "הוא היה במקום שהלקוחות שלו נמצאים בו. האתר מספר את הסיפור שלו, כדי שיהיה להם קל להיפתח.",
  },
  Acorn: {
    alt: "דף הבית של Acorn Furniture Removals",
    kind: "הובלות למשפחות",
    short: "מחיר קבוע, ואותו צוות מההתחלה ועד הסוף.",
    label: "Acorn, הובלות למשפחות, סנטרל קוסט",
    heading: "בלי הפתעות ביום המעבר.",
    text: "מחיר קבוע, ואותו צוות מההתחלה ועד הסוף. זה הדבר הראשון שרואים באתר.",
  },
  "Temple of the Soul": {
    alt: "דף הבית של Temple of the Soul",
    kind: "הקליניקה של אנדרו",
    short: "שקט, ברור, ומתחיל בשיחה.",
    label: "Temple of the Soul, הקליניקה של אנדרו, סנטרל קוסט",
    heading: "זה מתחיל בשיחה.",
    text: "אנשים באים לאנדרו עם דברים גדולים. אז האתר שקט, ומראה מי הוא ואיזו הכשרה הוא עבר.",
  },
  "Dry Ice Blasters": {
    alt: "דף הבית של Dry Ice Blasters",
    kind: "ניקוי תעשייתי",
    short: "שתי דרכים להזמין, והצעה במחיר קבוע תוך 24 שעות עבודה.",
    label: "Dry Ice Blasters, ניקוי תעשייתי, סנטרל קוסט",
    heading: "קל להזמין.",
    text: "ממלאים טופס או מתקשרים. הצעה במחיר קבוע מגיעה תוך 24 שעות עבודה.",
  },
  "Rainbow Retreat": {
    alt: "דף הבית של Rainbow Retreat: עצי אקליפטוס סביב מדשאה ירוקה",
    kind: "ריטריט בטבע",
    short: "יותר מ-300 דונם של טבע, ומרגישים את המקום.",
    label: "Rainbow Retreat, ריטריט בטבע, לייק מקוורי",
    heading: "מרגישים את המקום.",
    text: "יותר מ-300 דונם של טבע. נפתח ב-2027, וכבר עכשיו אפשר להשאיר פרטים.",
  },
  "Nick Kenny": {
    alt: "דף הבית של ניק קני: ניק מול אולם מלא בבית ספר",
    kind: "הרצאות בבתי ספר",
    short: "שתי תוכניות, והטלפון של ניק ממש שם.",
    label: "Nick Kenny, הרצאות בבתי ספר, אוסטרליה",
    heading: "בתי הספר יודעים את מי הם מזמינים.",
    text: "שתי תוכניות, מילים מהנהלות של בתי ספר, והטלפון של ניק ממש שם.",
  },
};

const URGENT_WORDS: Record<string, CardWords> = {
  "Expert Exterminating": {
    alt: "דף הבית של Expert Exterminating",
    kind: "הדברה, ניו יורק",
    short: "בוחרים את הבעיה, מקבלים הצעת מחיר.",
  },
  MoldAct: {
    alt: "דף הבית של MoldAct",
    kind: "טיפול בעובש, מוושינגטון הבירה ועד דרום פלורידה",
    short: "קובעים בדיקה בחינם, בטופס או בטלפון.",
  },
  "Flood Damage Experts": {
    alt: "דף הבית של Flood Damage Experts",
    kind: "תיקון נזקי מים, בולטימור, ניו ג׳רזי ומיאמי",
    short: "מתקשרים בכל שעה, ביום ובלילה.",
  },
};

/** The same websites in the same order. One without Hebrew words yet keeps its English ones. */
export const WEBSITES_HE: Website[] = WEBSITES.map((site) => ({ ...site, ...WORDS[site.name] }));
export const URGENT_WEBSITES_HE: WebsiteCard[] = URGENT_WEBSITES.map((site) => ({
  ...site,
  ...URGENT_WORDS[site.name],
}));
