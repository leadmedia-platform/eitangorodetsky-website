export const SITE_NAME = "Eitan Gorodetsky";
export const SITE_TITLE = "Eitan Gorodetsky: websites and marketing for small businesses";
export const SITE_DESCRIPTION =
  "Which clients do you actually want? I build your website and run your marketing to bring you those clients. You see what each one costs you.";
export const SITE_TITLE_HE = "איתן גורודצקי: אתרים ושיווק לעסקים קטנים";
export const SITE_DESCRIPTION_HE =
  "איזה לקוחות אתם באמת רוצים? אני בונה לכם אתר ועושה לכם את השיווק, כדי להביא בדיוק את הלקוחות האלה. ואתם רואים כמה עלה לכם כל אחד מהם.";
/** The picture that shows when a Hebrew page is shared. */
export const SHARE_IMAGE_HE = {
  url: "/images/site/share-he.png",
  width: 1200,
  height: 630,
  alt: "איזה לקוחות אתם באמת רוצים? eitangorodetsky.com",
};
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.eitangorodetsky.com";

export const NAV_LINKS = [
  { label: "Home",     href: "/" },
  { label: "Work",     href: "/building" },
  { label: "Services", href: "/work-with-me" },
  { label: "About",    href: "/about" },
  { label: "Writing",  href: "/writing" },
  { label: "Contact",  href: "/contact" },
] as const;

export const NAV_LINKS_HE = [
  { label: "בית",       href: "/he" },
  { label: "עבודות",    href: "/he/building" },
  { label: "שירותים",   href: "/he/work-with-me" },
  { label: "עליי",      href: "/he/about" },
  { label: "דברו איתי", href: "/he/contact" },
] as const;
