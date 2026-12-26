"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, NAV_LINKS_HE } from "@/lib/constants";
import { otherLanguagePath, type Lang } from "@/lib/i18n";

const WORDS = {
  en: {
    links: NAV_LINKS,
    main: "Main",
    menu: "Menu",
    close: "Close",
    place: "Central Coast, Australia. Working with people anywhere.",
    other: "עברית",
  },
  he: {
    links: NAV_LINKS_HE,
    main: "ראשי",
    menu: "תפריט",
    close: "סגירה",
    place: "סנטרל קוסט, אוסטרליה. אפשר לעבוד איתי מכל מקום.",
    other: "English",
  },
};

export default function Navigation({ lang = "en" }: { lang?: Lang }) {
  const words = WORDS[lang];
  const otherLang = lang === "he" ? "en" : "he";
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);

  const close = () => {
    if (menuRef.current) menuRef.current.open = false;
  };
  useEffect(close, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !menuRef.current?.open) return;
      close();
      menuRef.current.querySelector("summary")?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => (href === "/" || href === "/he" ? pathname === href : pathname.startsWith(href));
  const links = words.links.map((link) => (
    <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? "page" : undefined} onClick={close}>
      {link.label}
    </Link>
  ));

  return (
    <header className="site-head on-dark">
      <nav className="site-links" aria-label={words.main}>
        {links}
      </nav>
      {/* A plain link: the two languages have separate layouts, so this always loads a new page. */}
      <a
        href={otherLanguagePath(pathname, lang)}
        className="site-lang"
        lang={otherLang}
        hrefLang={otherLang}
        dir={otherLang === "he" ? "rtl" : "ltr"}
      >
        {words.other}
      </a>
      <details ref={menuRef} className="site-menu">
        <summary>
          <span className="when-closed">{words.menu}</span>
          <span className="when-open">{words.close}</span>
        </summary>
        <nav aria-label={words.main}>
          {links}
          <small>{words.place}</small>
        </nav>
      </details>
    </header>
  );
}
