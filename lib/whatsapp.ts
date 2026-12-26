/** Eitan's WhatsApp number: country code first, no + and no leading 0. */
const NUMBER = "61420219604";

/** Opens a chat with Eitan, with the message already typed in. */
export function whatsappHref(message = "Hi Eitan, "): string {
  return `https://wa.me/${NUMBER}?text=${encodeURIComponent(message)}`;
}
