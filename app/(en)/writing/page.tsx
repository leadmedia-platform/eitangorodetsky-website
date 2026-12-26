import type { Metadata } from "next";
import Link from "next/link";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import { getListedEssays } from "@/lib/essays";
import { groupEssays } from "@/lib/writing-groups";

export const metadata: Metadata = {
  title: "Writing",
  description: "What I’m building, and what I learned. Real projects, real numbers. Some of it didn’t work.",
  alternates: { canonical: "/writing" },
  openGraph: { title: "What I’m building, and what I learned", url: "/writing", type: "website" },
};

export default function WritingPage() {
  const essays = groupEssays(getListedEssays()).flatMap((group) =>
    group.essays.map((essay) => ({ ...essay, group: group.heading }))
  );
  return (
    <div className="site">
      <section className="on-dark">
        <Stage
          scene={["book", ...essays.map((essay) => essay.frontmatter.picture ?? "book")]}
          label="Small lights that form an open book, then a picture for each article"
        >
          <div className="step">
            <h1 className="display display-1">What I’m building, and what I learned.</h1>
            <p>Real projects, real numbers. Some of it didn’t work.</p>
          </div>
          {essays.map(({ slug, group, frontmatter }) => (
            <div key={slug} className="step">
              <p className="step-label">{group}</p>
              <h2 className="display essay-title">
                <Link href={`/writing/${slug}`}>{frontmatter.title}</Link>
              </h2>
              <p>{frontmatter.dek}</p>
              <p className="step-note">
                <Link href={`/writing/${slug}`} aria-label={`Read: ${frontmatter.title}`}>
                  Read it
                </Link>
              </p>
            </div>
          ))}
        </Stage>
      </section>
      <Ending />
    </div>
  );
}
