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

function formatMonth(iso: string): string {
  return new Date(iso).toLocaleDateString("en-AU", { month: "long", year: "numeric" });
}

export default function WritingPage() {
  return (
    <div className="site">
      <section className="on-dark">
        <Stage scene="writing" label="Small lights that form an open book">
          <div className="step">
            <h1 className="display display-1">What I’m building, and what I learned.</h1>
            <p>Real projects, real numbers. Some of it didn’t work.</p>
          </div>
        </Stage>
      </section>
      {groupEssays(getListedEssays()).map((group, i) => (
        <section key={group.heading} className={`band ${i % 2 ? "band-white" : "band-mint"}`}>
          <h2 className="display">{group.heading}</h2>
          <div className="rows">
            {group.essays.map(({ slug, frontmatter }) => (
              <Link key={slug} href={`/writing/${slug}`}>
                <h3>{frontmatter.title.replace(" — ", ": ")}</h3>
                <small>
                  {formatMonth(frontmatter.date)}
                  {frontmatter.readTime ? `, ${frontmatter.readTime} read` : ""}
                </small>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <Ending />
    </div>
  );
}
