/** One part of an essay: words with an optional heading, or a picture that takes the full width. */
export interface EssayPart {
  heading?: string;
  source: string;
  picture: boolean;
}

/** The address of a heading inside its page, such as #how-much-does-it-cost. */
export function headingId(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Splits an essay at its "## " headings and at pictures standing on their own line. */
export function splitEssay(content: string): EssayPart[] {
  const parts: EssayPart[] = [];
  let part: EssayPart = { source: "", picture: false };
  const close = () => {
    if (part.heading || part.source.trim()) parts.push(part);
  };
  let inCode = false;
  for (const line of content.split("\n")) {
    if (line.startsWith("```")) inCode = !inCode;
    if (!inCode && line.startsWith("## ")) {
      close();
      part = { heading: line.slice(3).trim(), source: "", picture: false };
    } else if (!inCode && /^<[A-Z]\w+ \/>$/.test(line)) {
      close();
      parts.push({ source: line, picture: true });
      part = { source: "", picture: false };
    } else {
      part.source += `${line}\n`;
    }
  }
  close();
  return parts;
}
