export const SITE_NAME = "Eitan Gorodetsky";
export const SITE_TITLE = "Eitan Gorodetsky: websites and marketing for small businesses";
export const SITE_DESCRIPTION =
  "Which clients do you actually want? I build your website and run your marketing to bring you those clients. You see what each one costs you.";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.eitangorodetsky.com";

export const NAV_LINKS = [
  { label: "Home",     href: "/" },
  { label: "Work",     href: "/building" },
  { label: "Services", href: "/work-with-me" },
  { label: "About",    href: "/about" },
  { label: "Writing",  href: "/writing" },
  { label: "Contact",  href: "/contact" },
] as const;
