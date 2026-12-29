import type { Metadata } from "next";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import { SITE_URL } from "@/lib/constants";
import Ending from "@/components/site/Ending";

export const metadata: Metadata = {
  title: "Free tools for small businesses",
  description: "Check what you own and what your agency owns, test your website’s words, and play two short games. Free, with nothing to sign up for.",
  alternates: { canonical: "/free-tools" },
  openGraph: { title: "Free tools for small businesses", url: "/free-tools", type: "website" },
};

const TOOLS = [
  {
    href: "/who-chatgpt-recommends",
    title: "Who does ChatGPT recommend?",
    line: "We asked it for a plumber, a dentist and a lawyer on the Central Coast 120 times. See who it named. One minute.",
  },
  {
    href: "/free-tools/what-do-you-own",
    title: "What do you own?",
    line: "Seven questions about your website and your accounts, then an email to your agency asking for what’s missing. Three minutes.",
  },
  {
    href: "/free-tools/call-the-plumber",
    title: "Call the plumber",
    line: "Your toilet is overflowing. Find the phone number on a terrible website before the water gets to the top. Two minutes.",
  },
  {
    href: "/free-tools/phone-is-ringing",
    title: "The phone is ringing",
    line: "Five people call. Choose what you say, then hear what they were thinking. Three minutes.",
  },
  {
    href: "/free-tools/swap-test",
    title: "The swap test",
    line: "Paste the words from your website, and see which ones could be on anyone’s. Two minutes.",
  },
  {
    href: "/why-clients-leave",
    title: "Why clients leave",
    line: "Guess what people complain about most, then see what 256 of them said. Two minutes.",
  },
];

export default function FreeToolsPage() {
  return (
    <div className="site">
      <PageSchema path="/free-tools" type="CollectionPage" items={TOOLS.map((tool) => ({ name: tool.title, url: `${SITE_URL}${tool.href}` }))} metadata={metadata} />
      <section className="opening on-dark">
        <h1 className="display display-1">Try these first.</h1>
        <p className="lead">They’re free, and you don’t need to leave your email.</p>
      </section>
      <section className="band band-white">
        <div className="rows">
          {TOOLS.map((tool) => (
            <Link key={tool.href} href={tool.href}>
              <h2 className="tools-name">{tool.title}</h2>
              <small>{tool.line}</small>
            </Link>
          ))}
        </div>
      </section>
      <Ending />
    </div>
  );
}
