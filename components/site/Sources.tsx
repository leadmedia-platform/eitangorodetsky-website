import type { EssaySource } from "@/lib/types";

/** Where the facts on a page come from. An entry without a link is our own record. */
export default function Sources({ items, className }: { items: EssaySource[]; className: string }) {
  return (
    <section className={`${className} sources`} aria-labelledby="sources">
      <h2 id="sources">Sources</h2>
      <ul>
        {items.map(({ name, url }) => (
          <li key={name}>{url ? <a href={url}>{name}</a> : name}</li>
        ))}
      </ul>
    </section>
  );
}
