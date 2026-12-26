import Link from "next/link";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import type { Lang } from "@/lib/i18n";

/** How most pages end. */
export default function Ending({ lang = "en" }: { lang?: Lang }) {
  const he = lang === "he";
  return (
    <section className="ending on-dark">
      <h2 className="display">{he ? "ספרו לי מה אתם עושים." : "Tell me what you do."}</h2>
      <div className="actions">
        <WhatsAppButton lang={lang} />
        <Link href={he ? "/he/contact" : "/contact"}>{he ? "או דרך הטופס" : "Or use the form"}</Link>
      </div>
    </section>
  );
}
