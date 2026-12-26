import Link from "next/link";
import SocialLink from "@/components/global/SocialLink";

export default function Footer() {
  return (
    <footer className="site-foot on-dark">
      <span>Eitan Gorodetsky. Central Coast, Australia. Working with people anywhere.</span>
      <nav aria-label="Footer">
        <Link href="/writing">Writing</Link>
        <SocialLink href="https://linkedin.com/in/socialeitan" platform="LinkedIn">
          LinkedIn
        </SocialLink>
        <Link href="/privacy">Privacy</Link>
      </nav>
    </footer>
  );
}
