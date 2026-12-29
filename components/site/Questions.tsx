import SchemaOrg from "@/components/global/SchemaOrg";
import { getFAQPageSchema } from "@/lib/structured-data";
import type { Question } from "@/lib/types";

/** Questions with short answers. The schema comes from the same list, so it only says what the page shows. */
export default function Questions({
  items,
  heading = "Good questions",
  className,
  id,
}: {
  items: Question[];
  heading?: string;
  className: string;
  id?: string;
}) {
  return (
    <section id={id} className={className}>
      <SchemaOrg data={getFAQPageSchema(items)} />
      <h2 className="display">{heading}</h2>
      <div className="questions">
        {items.map(({ question, answer }) => (
          <div key={question}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
