"use client";

import { usePathname } from "next/navigation";
import { trackCTAClick } from "@/lib/analytics";
import { whatsappHref } from "@/lib/whatsapp";

export default function WhatsAppButton() {
  const pathname = usePathname();
  return (
    <a
      className="btn"
      href={whatsappHref()}
      target="_blank"
      rel="noopener"
      onClick={() => trackCTAClick("whatsapp", pathname, "whatsapp")}
    >
      Message me on WhatsApp
    </a>
  );
}
