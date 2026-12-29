import Link from "next/link";
import SocialLink from "@/components/global/SocialLink";
import type { Lang } from "@/lib/i18n";

const WORDS = {
  en: {
    line: "Eitan Gorodetsky. Central Coast, Australia. Working with people anywhere.",
    label: "Footer",
    writing: "Writing",
    tools: "Free tools",
    privacy: "Privacy",
  },
  he: {
    line: "איתן גורודצקי. סנטרל קוסט, אוסטרליה. אפשר לעבוד איתי מכל מקום.",
    label: "תחתית העמוד",
    privacy: "פרטיות (באנגלית)",
  },
};

export default function Footer({ lang = "en" }: { lang?: Lang }) {
  const words = WORDS[lang];
  return (
    <footer className="site-foot on-dark">
      <span>{words.line}</span>
      <nav aria-label={words.label}>
        {"writing" in words && <Link href="/writing">{words.writing}</Link>}
        {"tools" in words && <Link href="/free-tools">{words.tools}</Link>}
        <SocialLink href="https://linkedin.com/in/socialeitan" platform="LinkedIn">
          LinkedIn
        </SocialLink>
        <Link href="/privacy">{words.privacy}</Link>
      </nav>
    </footer>
  );
}
