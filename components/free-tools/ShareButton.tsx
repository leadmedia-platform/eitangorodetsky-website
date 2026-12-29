"use client";

import { useState } from "react";
import { trackTool } from "@/lib/analytics";

/** Opens the phone's own share menu, or copies the text where there isn't one. */
export default function ShareButton({ tool, text, path, label }: { tool: string; text: string; path: string; label: string }) {
  const [said, setSaid] = useState("");
  const share = async () => {
    const join = path.includes("?") ? "&" : "?";
    const url = `https://www.eitangorodetsky.com${path}${join}utm_source=share&utm_medium=tool&utm_campaign=${tool}`;
    trackTool(tool, "share");
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (touch && navigator.share) {
      try {
        await navigator.share({ text, url });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setSaid("Copied. Paste it in a message.");
    } catch {
      setSaid(`${text} ${url}`);
    }
  };
  return (
    <>
      <button type="button" className="btn" onClick={share}>
        {label}
      </button>
      <span role="status" className="tool-said">
        {said}
      </span>
    </>
  );
}
