import Image from "next/image";
import type { WebsiteCard } from "@/lib/clients";

/** Screenshots of websites with a name and one line each: two a row, or three smaller ones. */
export default function WebsiteCards({ websites, small = false }: { websites: WebsiteCard[]; small?: boolean }) {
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
        </article>
      ))}
    </div>
  );
}
