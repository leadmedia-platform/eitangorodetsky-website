import Image from "next/image";
import Link from "next/link";
import type { WebsiteCard } from "@/lib/clients";

interface WebsiteCardsProps {
  websites: WebsiteCard[];
  small?: boolean;
  /** Link each one to its case study. They are only in English for now. */
  caseStudies?: boolean;
}

/** Screenshots of websites with a name and one line each: two a row, or three smaller ones. */
export default function WebsiteCards({ websites, small = false, caseStudies = false }: WebsiteCardsProps) {
  return (
    <div className={small ? "works works-small" : "works"}>
      {websites.map((site) => (
        <article key={site.name} className="work">
          <a href={site.href} target="_blank" rel="noopener" className="work-shot">
            <Image {...site.image} alt={site.alt} sizes={`(max-width: 820px) 92vw, ${small ? "30vw" : "44vw"}`} />
          </a>
          <h3>{site.name}</h3>
          <p className="work-kind">{site.kind}</p>
          <p>{site.short}</p>
          {caseStudies && (
            <p>
              <Link href={`/building/${site.slug}`} aria-label={`How we did it: ${site.name}`}>
                How we did it
              </Link>
            </p>
          )}
        </article>
      ))}
    </div>
  );
}
