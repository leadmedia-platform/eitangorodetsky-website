import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import PageSchema from "@/components/global/PageSchema";
import { getTopics, topicPath } from "@/lib/topics";
import { SITE_URL } from "@/lib/constants";

interface TopicPageProps {
  params: Promise<{ topic: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getTopics().map((topic) => ({ topic: topic.id }));
}

async function findTopic(params: TopicPageProps["params"]) {
  const { topic: id } = await params;
  return getTopics().find((topic) => topic.id === id);
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const topic = await findTopic(params);
  if (!topic) return {};
  return {
    title: topic.name,
    description: topic.line,
    alternates: { canonical: topicPath(topic) },
    openGraph: { title: topic.name, description: topic.line, url: topicPath(topic), type: "website" },
  };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const topic = await findTopic(params);
  if (!topic) notFound();
  const others = getTopics().filter((other) => other.id !== topic.id);

  return (
    <div className="site">
      <PageSchema
        path={topicPath(topic)}
        metadata={{ title: topic.name, description: topic.line }}
        type="CollectionPage"
        parents={[{ name: "Writing", path: "/writing" }]}
        items={topic.essays.map(({ slug, frontmatter }) => ({
          name: frontmatter.title,
          url: `${SITE_URL}/writing/${slug}`,
        }))}
      />
      <header className="on-dark">
        <Stage scene={[topic.picture]} label="A picture made of small lights">
          <div className="step">
            <p className="step-label">
              <Link href="/writing">Writing</Link>
            </p>
            <h1 className="display essay-title">{topic.name}</h1>
            <p>{topic.line}</p>
          </div>
        </Stage>
      </header>
      <section className="band band-white" aria-labelledby="articles">
        <h2 id="articles" className="display">
          Articles
        </h2>
        <div className="rows">
          {topic.essays.map(({ slug, frontmatter }) => (
            <Link key={slug} href={`/writing/${slug}`}>
              <h3>{frontmatter.title}</h3>
              {frontmatter.dek && <small>{frontmatter.dek}</small>}
            </Link>
          ))}
        </div>
      </section>
      {others.length > 0 && (
        <nav className="band band-mint" aria-labelledby="other-topics">
          <h2 id="other-topics" className="display">
            Other topics
          </h2>
          <div className="rows">
            {others.map((other) => (
              <Link key={other.id} href={topicPath(other)}>
                <h3>{other.name}</h3>
              </Link>
            ))}
          </div>
        </nav>
      )}
      <Ending />
    </div>
  );
}
