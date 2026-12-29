import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SchemaOrg from "@/components/global/SchemaOrg";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import Questions from "@/components/site/Questions";
import Sources from "@/components/site/Sources";
import Words from "@/components/site/Words";
import { CASE_STUDIES, CASE_STUDIES_PUBLISHED, CASE_STUDIES_UPDATED } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/constants";
import { PROCESS } from "@/lib/process";
import { getBreadcrumbSchema, getCaseStudySchema } from "@/lib/structured-data";

interface Props {
  params: Promise<{ slug: string }>;
}

const updated = new Date(CASE_STUDIES_UPDATED).toLocaleDateString("en-AU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map(({ website }) => ({ slug: website.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find(({ website }) => website.slug === slug);
  if (!study) return {};
  const title = study.searchTitle;
  return {
    title,
    description: study.answer,
    alternates: { canonical: `/building/${slug}` },
    openGraph: { title, url: `/building/${slug}`, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const at = CASE_STUDIES.findIndex(({ website }) => website.slug === slug);
  if (at < 0) notFound();
  const study = CASE_STUDIES[at];
  const next = CASE_STUDIES[(at + 1) % CASE_STUDIES.length].website;
  const { website, need, finding, extra } = study;
  // Bands alternate, and only Acorn has the extra one.
  const [tint, otherTint] = extra ? ["band-mint", "band-white"] : ["band-white", "band-mint"];
  const words = [
    study.answer,
    need.text,
    finding.text,
    ...study.facts.map(({ text }) => text),
    ...study.sections.flatMap(({ heading, text }) => [heading, ...text]),
    ...study.change.text,
    ...study.questions.flatMap(({ question, answer }) => [question, answer]),
  ].join(" ");

  return (
    <div className="site">
      <SchemaOrg
        data={getBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Work", url: `${SITE_URL}/building` },
          { name: website.name, url: `${SITE_URL}/building/${slug}` },
        ])}
      />
      <SchemaOrg
        data={getCaseStudySchema({
          path: `/building/${slug}`,
          headline: study.searchTitle,
          description: study.answer,
          datePublished: CASE_STUDIES_PUBLISHED,
          dateModified: CASE_STUDIES_UPDATED,
          image: `${SITE_URL}${website.image.src}`,
          about: { name: website.name, url: website.href },
          sources: study.sources,
          wordCount: words.split(/\s+/).length,
        })}
      />
      <section className="on-dark">
        <Stage
          scene={[study.picture, "site"]}
          label={`Small lights that form ${study.pictureLabel}, then a website`}
        >
          <div className="step">
            <p className="step-label">{study.label}</p>
            <h1 className="display display-1">{study.heading}</h1>
            <p>{study.answer}</p>
          </div>
          <div className="step">
            <h2 className="display">{need.heading}</h2>
            <p>{need.text}</p>
            <a href={website.href} target="_blank" rel="noopener" className="step-shot">
              <Image {...website.image} alt={website.alt} sizes="(max-width: 820px) 92vw, 560px" />
            </a>
            <p>
              <a href={website.href} target="_blank" rel="noopener">
                See the website
              </a>
            </p>
          </div>
        </Stage>
      </section>

      <section className="band band-mint essay-part">
        <div>
          <h2 className="display">The short version</h2>
          <p className="essay-date">
            By{" "}
            <Link href="/about" rel="author">
              Eitan Gorodetsky
            </Link>
            <span>
              Updated <time dateTime={CASE_STUDIES_UPDATED}>{updated}</time>
            </span>
          </p>
        </div>
        <dl className="facts">
          {study.facts.map(({ name, text }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="band band-white story">
        {study.sections.map(({ step, heading, text }) => (
          <section key={heading} className="essay-part">
            <div>
              <p className="band-label">{PROCESS[step].title}</p>
              <h2 className="display">{heading}</h2>
            </div>
            <div className="essay-words">
              {text.map((paragraph) => (
                <p key={paragraph}>
                  <Words text={paragraph} />
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="band on-dark">
        <p className="band-label">What we found</p>
        <h2 className="display">{finding.heading}</h2>
        <p className="lead">{finding.text}</p>
      </section>

      <section className="band band-mint essay-part">
        <h2 className="display">{study.change.heading}</h2>
        <div className="essay-words">
          {study.change.text.map((paragraph) => (
            <p key={paragraph}>
              <Words text={paragraph} />
            </p>
          ))}
        </div>
      </section>

      {extra && (
        <section className="band band-white">
          <div className="two">
            <div>
              <h2 className="display">{extra.heading}</h2>
              <p className="lead">{extra.text}</p>
              <p className="lead">
                <a href={extra.href} target="_blank" rel="noopener">
                  {extra.link}
                </a>
              </p>
            </div>
            <a href={extra.href} target="_blank" rel="noopener" className="work-shot">
              <Image {...extra.image} alt={extra.alt} sizes="(max-width: 820px) 92vw, 44vw" />
            </a>
          </div>
        </section>
      )}

      <Questions items={study.questions} className={`band ${tint}`} />
      <Sources items={study.sources} className={`band ${otherTint}`} />

      <section className={`band ${tint} band-slim`}>
        <div className="next-links">
          <Link href={`/building/${next.slug}`} className="big-link">
            Next: {next.name}
          </Link>
          <Link href="/90-days" className="big-link">
            How the 90 days work
          </Link>
        </div>
      </section>
      <Ending />
    </div>
  );
}
