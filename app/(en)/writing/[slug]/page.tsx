import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import Link from "next/link";
import { getEssayBySlug, getEssaySlugs, getListedEssays } from "@/lib/essays";
import { mdxComponents } from "@/components/mdx/MDXComponents";
import Stage from "@/components/lights/Stage";
import Questions from "@/components/site/Questions";
import Sources from "@/components/site/Sources";
import Ending from "@/components/site/Ending";
import SchemaOrg from "@/components/global/SchemaOrg";
import ScrollDepthTracker from "@/components/global/ScrollDepthTracker";
import { getEssayArticleSchema, getBreadcrumbSchema } from "@/lib/structured-data";
import { headingId, splitEssay } from "@/lib/essay-parts";
import { getTopics, topicPath } from "@/lib/topics";
import { SITE_URL } from "@/lib/constants";

interface EssayPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getEssaySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: EssayPageProps): Promise<Metadata> {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);
  if (!essay) return {};

  return {
    title: essay.frontmatter.title,
    description: essay.frontmatter.excerpt,
    alternates: { canonical: `/writing/${slug}` },
    openGraph: {
      title: `${essay.frontmatter.title} — Eitan Gorodetsky`,
      description: essay.frontmatter.excerpt,
      type: "article",
      publishedTime: essay.frontmatter.date,
      authors: [essay.frontmatter.author || "Eitan Gorodetsky"],
    },
  };
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function EssayPage({ params }: EssayPageProps) {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);
  if (!essay) notFound();

  const parts = await Promise.all(
    splitEssay(essay.content).map(async (part) => ({
      ...part,
      content: (await compileMDX({
        source: part.source,
        components: mdxComponents,
        options: { mdxOptions: { remarkPlugins: [remarkGfm] } },
      })).content,
    }))
  );

  const fm = essay.frontmatter;
  const wordCount = essay.content.trim().split(/\s+/).filter(Boolean).length;
  const allEssays = getListedEssays();
  // Hidden essays have no topic.
  const topics = getTopics();
  const topic = topics.find((t) => t.essays.some((e) => e.slug === slug));
  // Always three: the hand-picked ones first, then the same topic, then newest.
  const picked = allEssays.filter((e) => fm.related?.includes(e.slug));
  const others = allEssays.filter((e) => e.slug !== slug && !picked.includes(e));
  const relatedEssays = [
    ...picked,
    ...others.filter((e) => topic?.slugs.includes(e.slug)),
    ...others.filter((e) => !topic?.slugs.includes(e.slug)),
  ].slice(0, Math.max(3, picked.length));

  const showQuestions = !fm.hidden && !!fm.faqs?.length;
  const contents = parts.flatMap(({ heading }) => (heading ? [{ id: headingId(heading), name: heading }] : []));
  if (showQuestions) contents.push({ id: "good-questions", name: "Good questions" });

  // The words sit on white and mint in turn. Pictures get a dark band of their own.
  let turn = 0;
  const band = () => (turn++ % 2 ? "band band-mint" : "band band-white");

  return (
    <div className="site">
      <ScrollDepthTracker slug={slug} />
      <SchemaOrg data={getEssayArticleSchema(slug, fm, { wordCount, section: topic?.name })} />
      <SchemaOrg
        data={getBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Writing", url: `${SITE_URL}/writing` },
          ...(topic ? [{ name: topic.name, url: `${SITE_URL}${topicPath(topic)}` }] : []),
          { name: fm.title, url: `${SITE_URL}/writing/${slug}` },
        ])}
      />

      <article>
        <header className="on-dark">
          <Stage scene={[fm.picture ?? "book"]} label="A picture made of small lights">
            <div className="step">
              {topic && (
                <p className="step-label">
                  <Link href={topicPath(topic)}>{topic.name}</Link>
                </p>
              )}
              <h1 className="display essay-title">{fm.title}</h1>
              {fm.dek && <p>{fm.dek}</p>}
            </div>
          </Stage>
        </header>
        {parts.map((part, i) =>
          part.picture ? (
            <div key={i} className="band on-dark">
              {part.content}
            </div>
          ) : (
            <section
              key={i}
              id={part.heading ? headingId(part.heading) : undefined}
              className={`${band()} essay-part`}
            >
              {part.heading ? (
                <h2 className="display">{part.heading}</h2>
              ) : (
                <div className="essay-date">
                  {i === 0 && (
                    <>
                      By{" "}
                      <Link href="/about" rel="author">
                        {fm.author ?? "Eitan Gorodetsky"}
                      </Link>
                      <span>
                        {fm.dateModified ? "Updated " : ""}
                        <time dateTime={fm.dateModified ?? fm.date}>{formatDate(fm.dateModified ?? fm.date)}</time>
                      </span>
                      {fm.readTime && <span>{fm.readTime} read</span>}
                    </>
                  )}
                </div>
              )}
              <div className="essay-words">
                {part.content}
                {i === 0 && !fm.hidden && contents.length > 3 && (
                  <nav className="essay-contents" aria-labelledby="contents">
                    <h2 id="contents">In this article</h2>
                    <ol>
                      {contents.map(({ id, name }) => (
                        <li key={id}>
                          <a href={`#${id}`}>{name}</a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
              </div>
            </section>
          )
        )}
        {showQuestions && <Questions id="good-questions" items={fm.faqs!} className={band()} />}
        {!fm.hidden && fm.sources && fm.sources.length > 0 && <Sources items={fm.sources} className={band()} />}
      </article>
      <nav className={band()} aria-labelledby="more-articles">
        <h2 id="more-articles" className="display">
          More articles
        </h2>
        <div className="rows">
          {relatedEssays.map((e) => (
            <Link key={e.slug} href={`/writing/${e.slug}`}>
              <h3>{e.frontmatter.title}</h3>
              <small>{topics.find((t) => t.slugs.includes(e.slug))?.name}</small>
            </Link>
          ))}
        </div>
        <p className="after-rows">
          <Link href="/writing">See all the articles by topic</Link>
        </p>
      </nav>
      <Ending />
    </div>
  );
}
