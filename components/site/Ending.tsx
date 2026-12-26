import Link from "next/link";
import WhatsAppButton from "@/components/site/WhatsAppButton";

/** How most pages end. */
export default function Ending() {
  return (
    <section className="ending on-dark">
      <h2 className="display">Tell me what you do.</h2>
      <div className="actions">
        <WhatsAppButton />
        <Link href="/contact">Or use the form</Link>
      </div>
    </section>
  );
}
