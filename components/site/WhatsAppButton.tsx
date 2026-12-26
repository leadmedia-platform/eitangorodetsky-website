"use client";

import { usePathname } from "next/navigation";
import { trackCTAClick } from "@/lib/analytics";
import type { Lang } from "@/lib/i18n";
import { whatsappHref } from "@/lib/whatsapp";

export default function WhatsAppButton({ lang = "en" }: { lang?: Lang }) {
  const pathname = usePathname();
  return (
    <a
      className="btn"
      href={lang === "he" ? whatsappHref("היי איתן, ") : whatsappHref()}
      target="_blank"
      rel="noopener"
      onClick={() => trackCTAClick("whatsapp", pathname, "whatsapp")}
    >
      {lang === "he" ? "כתבו לי בוואטסאפ" : "Message me on WhatsApp"}
    </a>
  );
}
