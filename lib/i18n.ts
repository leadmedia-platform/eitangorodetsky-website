export type Lang = "en" | "he";

/** The pages that exist in both languages, by their English address. The Hebrew one is the same under /he. */
export const TRANSLATED_PATHS = [
  "/",
  "/building",
  "/work-with-me",
  "/ai",
  "/about",
  "/contact",
  "/career",
  "/inner-world",
];

function hebrewPath(path: string): string {
  return path === "/" ? "/he" : `/he${path}`;
}

/** The same page in the other language, or that language's home page when there isn't one. */
export function otherLanguagePath(pathname: string, lang: Lang): string {
  const english = lang === "he" ? pathname.replace(/^\/he(?=\/|$)/, "") || "/" : pathname;
  const path = TRANSLATED_PATHS.includes(english) ? english : "/";
  return lang === "he" ? path : hebrewPath(path);
}

/** Addresses of a page in each language, for search engines. */
export function languageUrls(siteUrl: string, path: string): Record<string, string> {
  const english = path === "/" ? siteUrl : `${siteUrl}${path}`;
  return { en: english, he: `${siteUrl}${hebrewPath(path)}`, "x-default": english };
}
