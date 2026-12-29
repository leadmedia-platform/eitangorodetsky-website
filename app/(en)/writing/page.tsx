import type { Metadata } from "next";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import { SITE_URL } from "@/lib/constants";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import { getTopics, topicPath } from "@/lib/topics";

/** A topic shows this many articles here. The rest are on its own page. */
const SHOWN = 6;

export const metadata: Metadata = {
  title: "Writing",
  description: "What I’m building, and what I learned. Real projects, real numbers. Some of it didn’t work.",
  alternates: { canonical: "/writing" },
  openGraph: { title: "What I’m building, and what I learned", url: "/writing", type: "website" },
};

export default function WritingPage() {
  const topics = getTopics();
  return (
    <div className="site">
      <PageSchema path="/writing" type="CollectionPage" items={topics.map((topic) => ({ name: topic.name, url: `${SITE_URL}${topicPath(topic)}` }))} metadata={metadata} />
      <section className="on-dark">
        <Stage
          scene={["book", ...topics.map((topic) => topic.picture)]}
          label="Small lights that form an open book, then a picture for each topic"
        >
          <div className="step">
            <h1 className="display display-1">What I’m building, and what I learned.</h1>
            <p>Real projects, real numbers. Some of it didn’t work.</p>
            <nav aria-label="Topics">
              <ul className="step-list step-jump">
                {topics.map((topic) => (
                  <li key={topic.id}>
                    <a href={`#${topic.id}`}>{topic.name}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          {topics.map((topic) => (
            <div key={topic.id} id={topic.id} className="step">
              <h2 className="display essay-title">
                <Link href={topicPath(topic)}>{topic.name}</Link>
              </h2>
              <p>{topic.line}</p>
              <ul className="step-list">
                {topic.essays.slice(0, SHOWN).map(({ slug, frontmatter }) => (
                  <li key={slug}>
                    <Link href={`/writing/${slug}`}>{frontmatter.title}</Link>
                  </li>
                ))}
              </ul>
              {topic.essays.length > SHOWN && (
                <p className="step-note">
                  <Link href={topicPath(topic)} aria-label={`See all the articles: ${topic.name}`}>
                    See all {topic.essays.length}
                  </Link>
                </p>
              )}
            </div>
          ))}
        </Stage>
      </section>
      <Ending />
    </div>
  );
}
