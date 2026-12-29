import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SchemaOrg from "@/components/global/SchemaOrg";
import Stage from "@/components/lights/Stage";
import Ending from "@/components/site/Ending";
import Steps from "@/components/site/Steps";
import { CASE_STUDIES } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/constants";
import { PROCESS, PROCESS_ORDER } from "@/lib/process";
import { getBreadcrumbSchema } from "@/lib/structured-data";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map(({ website }) => ({ slug: website.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find(({ website }) => website.slug === slug);
  if (!study) return {};
  const title = `${study.website.name}: how we did it`;
  return {
    title,
    description: `${study.need.heading} ${study.need.text}`,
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
  const steps = PROCESS_ORDER.flatMap((step) => {
    const text = study.steps[step];
    return text ? [{ title: PROCESS[step].title, text }] : [];
  });

  return (
    <div className="site">
      <SchemaOrg
        data={getBreadcrumbSchema([
          { name: "Work", url: `${SITE_URL}/building` },
          { name: website.name, url: `${SITE_URL}/building/${slug}` },
        ])}
      />
      <section className="on-dark">
        <Stage
          scene={[study.picture, "site"]}
          label={`Small lights that form ${study.pictureLabel}, then a website`}
        >
          <div className="step">
            <p className="step-label">{study.label}</p>
            <h1 className="display display-1">{study.heading}</h1>
            <p>{study.intro}</p>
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

      <section className="band band-mint">
        <h2 className="display">How we did it</h2>
        <Steps steps={steps} />
      </section>

      <section className="band on-dark">
        <p className="band-label">What we found</p>
        <h2 className="display">{finding.heading}</h2>
        <p className="lead">{finding.text}</p>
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

      <section className="band band-white band-slim">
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
