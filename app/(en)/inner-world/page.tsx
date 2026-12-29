import type { Metadata } from "next";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import Stage from "@/components/lights/Stage";

export const metadata: Metadata = {
  title: "The other side of me",
  description:
    "Diving, sound, Kabbalah and bodywork. You don’t need any of this to work with me. But it’s how I learned to listen.",
  alternates: { canonical: "/inner-world" },
  openGraph: { title: "The other side of me", url: "/inner-world", type: "website" },
};

const practices = [
  {
    title: "Diving",
    text: "I dive on one breath, down to 20 metres. You can’t force it. You have to let go.",
    more: "More on diving",
    href: "/inner-world/freediving",
  },
  {
    title: "Sound",
    text: "Bowls, gongs, voice. You learn to hear what’s going on in a room.",
    more: "More on sound",
    href: "/inner-world/sound-healing",
  },
  {
    title: "Kabbalah",
    text: "I’m Jewish, and I’ve studied it for years. You learn to look at what’s under the surface.",
    more: "More on Kabbalah",
    href: "/inner-world/kabbalah",
  },
  {
    title: "Bodywork",
    text: "I trained in Thai yoga massage. You learn to feel where a person is holding tension.",
    more: "More on bodywork",
    href: "/inner-world/bodywork",
  },
];

export default function InnerWorldPage() {
  return (
    <div className="site">
      <PageSchema path="/inner-world" parents={[{ name: "About", path: "/about" }]} metadata={metadata} />
      <section className="on-dark">
        <Stage
          scene="innerWorld"
          className="stage-deep"
          label="Small lights that form the sun over the sea, a diver going down a line, rings of sound, the Tree of Life and a pair of hands"
        >
          <div className="step">
            <h1 className="display display-1">The other side of me</h1>
            <p>You don’t need any of this to work with me. But it’s how I learned to listen.</p>
          </div>
          {practices.map((p) => (
            <div key={p.href} className="step">
              <h2 className="display">{p.title}</h2>
              <p>{p.text}</p>
              <p>
                <Link href={p.href}>{p.more}</Link>
              </p>
            </div>
          ))}
        </Stage>
      </section>
      <section className="ending ending-deep on-dark">
        <Link href="/about">Back to About</Link>
      </section>
    </div>
  );
}
