"use client";

import { useRef, useState } from "react";
import ShareButton from "@/components/free-tools/ShareButton";
import { trackTool } from "@/lib/analytics";
import { PLACES, QUESTIONS_ASKED, TRADES } from "@/lib/free-tools/chatgpt-coast";

/** Pick a trade and a place, then see one light for every answer that named each business. */
export default function ChatGPTCoast() {
  const [trade, setTrade] = useState(TRADES[0]);
  const [place, setPlace] = useState(0);
  const started = useRef(false);
  const start = () => {
    if (!started.current) trackTool("who-chatgpt-recommends", "start");
    started.current = true;
  };
  const named = trade.businesses
    .filter((b) => b.named[place] > 0)
    .sort((a, b) => b.named[place] - a.named[place] || a.name.localeCompare(b.name));
  const rows = named.filter((b) => b.named[place] > 1);
  const once = named.length - rows.length;

  return (
    <div className="leave">
      <div className="leave-tabs" role="group" aria-label="Choose who you need">
        {TRADES.map((t) => (
          <button
            key={t.id}
            type="button"
            className="tool-choice"
            aria-pressed={t === trade}
            onClick={() => {
              start();
              setTrade(t);
            }}
          >
            {t.plural[0].toUpperCase() + t.plural.slice(1)}
          </button>
        ))}
      </div>
      <div className="leave-tabs" role="group" aria-label="Choose where">
        {PLACES.map((p, i) => (
          <button
            key={p}
            type="button"
            className="tool-choice"
            aria-pressed={i === place}
            onClick={() => {
              start();
              setPlace(i);
            }}
          >
            {p}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h2 className="display">“{QUESTIONS_ASKED[place](trade.id)}”</h2>
        <ul className="leave-rows">
          {rows.map((b) => (
            <li key={b.name}>
              <p>{b.name}</p>
              <p className="leave-lights">
                <span aria-hidden="true">
                  {Array.from({ length: 10 }, (_, i) => (
                    <i key={i} className={i < b.named[place] ? "is-top" : "is-off"} />
                  ))}
                </span>
                <b>{b.named[place]} of 10</b>
              </p>
            </li>
          ))}
        </ul>
        <p className="leave-key">
          We asked ten times. Each amber light is one answer that named them.
          {once > 0 && ` ${once} more ${once === 1 ? "was" : "were"} named once.`}
        </p>
      </div>
      <div className="actions">
        <ShareButton
          tool="who-chatgpt-recommends"
          path="/who-chatgpt-recommends"
          label="Send it to someone"
          text="Who does ChatGPT recommend on the Central Coast? They asked it 120 times:"
        />
      </div>
    </div>
  );
}
