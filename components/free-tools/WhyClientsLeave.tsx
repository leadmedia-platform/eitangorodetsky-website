"use client";

import { useRef, useState } from "react";
import ShareButton from "@/components/free-tools/ShareButton";
import { trackTool } from "@/lib/analytics";
import { PROFESSIONS, type Profession } from "@/lib/free-tools/clients-leave";

/** Reasons in a fixed order that doesn't give the answer away. */
const alphabetical = (p: Profession) =>
  p.reasons.filter((r) => r.id !== "other").sort((a, b) => a.label.localeCompare(b.label));

/** Guess the biggest reason first, then see one light for every person who complained. */
export default function WhyClientsLeave() {
  const [at, setAt] = useState(0);
  const [guess, setGuess] = useState<Record<string, string>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const p = PROFESSIONS[at];
  const picked = p.reasons.find((r) => r.id === guess[p.id]);
  const top = p.reasons[0];
  const right = picked?.id === top.id;

  const choose = (id: string) => {
    if (!Object.keys(guess).length) trackTool("why-clients-leave", "start");
    if (Object.keys(guess).length === PROFESSIONS.length - 1) trackTool("why-clients-leave", "finish");
    setGuess((g) => ({ ...g, [p.id]: id }));
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
  };

  return (
    <div className="leave">
      <div className="leave-tabs" role="group" aria-label="Choose a profession">
        {PROFESSIONS.map((x, i) => (
          <button key={x.id} type="button" className="tool-choice" aria-pressed={i === at} onClick={() => setAt(i)}>
            {x.name[0].toUpperCase() + x.name.slice(1)}
          </button>
        ))}
      </div>
      <h2 className="display" ref={heading} tabIndex={-1}>
        {picked ? (right ? "Yes, that’s the one." : `The biggest reason: ${top.label[0].toLowerCase()}${top.label.slice(1)}.`) : `${p.complaints} people complained about their ${p.name}. What was it, most often?`}
      </h2>
      {!picked ? (
        <div className="tool-choices">
          {alphabetical(p).map((r) => (
            <button key={r.id} type="button" className="tool-choice" onClick={() => choose(r.id)}>
              {r.label}
            </button>
          ))}
        </div>
      ) : (
        <>
          <p className="play-sub">{p.finding}</p>
          <ul className="leave-rows">
            {[...p.reasons, { id: "split", label: "The two readings didn’t agree on the reason", count: p.split }].map((r) => (
              <li key={r.id}>
                <p>
                  {r.label}
                  {r.id === picked.id && <small> (your guess)</small>}
                </p>
                <p className="leave-lights">
                  <span aria-hidden="true">
                    {Array.from({ length: r.count }, (_, i) => (
                      <i key={i} className={r.id === top.id ? "is-top" : ""} />
                    ))}
                  </span>
                  <b>{r.count}</b>
                </p>
              </li>
            ))}
          </ul>
          <p className="leave-key">Each light is one person’s comment.</p>
          <figure className="play-thought">
            <figcaption>What you can do today</figcaption>
            <blockquote>{p.today}</blockquote>
          </figure>
          <div className="actions">
            {at < PROFESSIONS.length - 1 ? (
              <button type="button" className="btn" onClick={() => setAt(at + 1)}>
                Now the {PROFESSIONS[at + 1].name}
              </button>
            ) : (
              <ShareButton
                tool="why-clients-leave"
                path="/why-clients-leave"
                label="Send it to someone"
                text="What makes people leave their therapist, dentist, lawyer or builder? Guess first:"
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}
