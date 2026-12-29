"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ShareButton from "@/components/free-tools/ShareButton";
import { trackTool } from "@/lib/analytics";
import { looksEnglish, shared, swapTest, type Line } from "@/lib/free-tools/swap";

const EXAMPLE = `Welcome to our boutique retreat, nestled in the heart of nature.
Escape the hustle and bustle and relax and unwind in our tranquil setting.
Our friendly team is passionate about creating unforgettable experiences.
There are 6 rooms and one long table, and dinner is at 7.
We offer a wide range of tailored packages to suit your needs.
Last winter a guest slept eleven hours and missed breakfast, so now breakfast has no time.
The road is dirt for the last 4 km, and there’s no phone reception after the gate.
Contact us today to book your perfect getaway.`;

const LIMIT = 20000;
const MAX_ASK = 5;

/**
 * People paste their own words here, and we promise that nothing is sent.
 * data-clarity-mask keeps those words out of Clarity's session recordings, so
 * every screen that shows them needs it.
 */
export default function SwapTest() {
  const [mine, setMine] = useState("");
  const [theirs, setTheirs] = useState("");
  const [compare, setCompare] = useState(false);
  const [lines, setLines] = useState<Line[] | null>(null);
  const [asking, setAsking] = useState<number[]>([]);
  const [hint, setHint] = useState("");
  const result = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const run = (text: string) => {
    if (!text.trim()) return setHint("Paste some words from your website first.");
    if (!looksEnglish(text)) return setHint("For now it only reads English.");
    const found = swapTest(text.slice(0, LIMIT));
    if (found.filter((l) => l.kind !== "must").length < 2) return setHint("That’s too short. Paste at least two full sentences.");
    setHint("");
    setLines(found);
    // Longer sentences first: they say more, so they're worth the owner's time.
    setAsking(
      found
        .filter((l) => l.kind === "ask")
        .sort((a, b) => Number(!!b.phrase) - Number(!!a.phrase) || b.text.length - a.text.length)
        .slice(0, MAX_ASK)
        .map((l) => l.id),
    );
    trackTool("swap-test", "start");
  };

  useEffect(() => {
    if (!lines) return;
    result.current?.scrollIntoView({ block: "start" });
    heading.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lines === null, asking.length === 0]);

  const set = (id: number, kind: Line["kind"]) => setLines((all) => all && all.map((l) => (l.id === id ? { ...l, kind } : l)));
  const answer = (kind: Line["kind"]) => {
    set(asking[0], kind);
    if (asking.length === 1) trackTool("swap-test", "finish");
    setAsking((a) => a.slice(1));
  };

  const both = useMemo(() => (lines && compare && theirs.trim() ? shared(mine, theirs) : []), [lines, compare, mine, theirs]);

  if (!lines) {
    return (
      <form
        className="swap-form"
        data-clarity-mask="true"
        onSubmit={(e) => {
          e.preventDefault();
          run(mine);
        }}
      >
        <label htmlFor="swap-mine">The words on your website</label>
        <textarea
          id="swap-mine"
          rows={9}
          maxLength={LIMIT}
          value={mine}
          onChange={(e) => setMine(e.target.value)}
          placeholder="Open your homepage or your About page, copy everything, and paste it here."
        />
        {compare && (
          <>
            <label htmlFor="swap-theirs">The words on another website like yours</label>
            <textarea id="swap-theirs" rows={6} maxLength={LIMIT} value={theirs} onChange={(e) => setTheirs(e.target.value)} />
          </>
        )}
        <p role="status" className="tool-said">
          {hint}
        </p>
        <div className="actions">
          <button type="submit" className="btn">
            Swap the names
          </button>
          <button
            type="button"
            className="plain"
            onClick={() => {
              setMine(EXAMPLE);
              run(EXAMPLE);
            }}
          >
            Try an example
          </button>
          {!compare && (
            <button type="button" className="plain" onClick={() => setCompare(true)}>
              Compare with another website
            </button>
          )}
        </div>
        <p className="swap-note">Your words stay in your browser. Nothing is sent or saved.</p>
      </form>
    );
  }

  if (asking.length) {
    const line = lines.find((l) => l.id === asking[0])!;
    return (
      <div ref={result} className="swap-ask" data-clarity-mask="true" aria-live="polite">
        <h2 className="tool-ask" ref={heading} tabIndex={-1}>
          Could another business like yours say this?
        </h2>
        <blockquote className="display">“{line.text}”</blockquote>
        <div className="actions">
          <button type="button" className="btn" onClick={() => answer("anyone")}>
            Yes, they could
          </button>
          <button type="button" className="btn" onClick={() => answer("yours")}>
            No, only us
          </button>
          <span className="tool-said">
            {asking.length === 1 ? "Last one" : `${asking.length} to go`}
          </span>
        </div>
      </div>
    );
  }

  const counted = lines.filter((l) => l.kind !== "must");
  // Anything we didn't ask about counts as anyone's only when it has a worn phrase in it.
  const any = counted.filter((l) => l.kind === "anyone");
  const yours = counted.filter((l) => l.kind === "yours");
  const best = [...yours].sort((a, b) => b.text.length - a.text.length).find((l) => l.text.length < 200) ?? yours[0];
  const fixes = [...new Map(any.filter((l) => l.ask).map((l) => [l.ask, l])).values()].slice(0, 5);
  const n = counted.length;

  return (
    <div ref={result} className="swap-result" data-clarity-mask="true">
      <h2 className="display" ref={heading} tabIndex={-1}>
        {any.length === 0
          ? "Nobody else could use this page."
          : `${any.length} of your ${n} sentences could be on any website.`}
      </h2>
      <div className="actions">
        <ShareButton
          tool="swap-test"
          path="/free-tools/swap-test"
          label="Send it to someone"
          text={
            any.length === 0
              ? "I put my website through the swap test. No one else could use my words. Try yours:"
              : `${any.length} of the ${n} sentences on my website could be on anyone’s. Try yours:`
          }
        />
        <button
          type="button"
          className="plain"
          onClick={() => {
            setLines(null);
            if (mine === EXAMPLE) setMine("");
          }}
        >
          {mine === EXAMPLE ? "Try your own words" : "Change the words"}
        </button>
      </div>

      {best && (
        <figure className="swap-best">
          <figcaption>This one is yours. Put it at the top.</figcaption>
          <blockquote>“{best.text}”</blockquote>
        </figure>
      )}

      {fixes.length > 0 && (
        <>
          <h3 className="swap-head">To make a sentence yours, answer the question next to it.</h3>
          <dl className="swap-fixes">
            {fixes.map((l) => (
              <div key={l.id}>
                <dt>“{l.phrase}”</dt>
                <dd>{l.ask}</dd>
              </div>
            ))}
          </dl>
        </>
      )}

      {compare && theirs.trim() && (
        <>
          <h3 className="swap-head">{both.length ? "You both say this." : "You don’t share any phrases with them."}</h3>
          {both.length > 0 && (
            <ul className="swap-both">
              {both.map((b) => (
                <li key={b}>“{b}”</li>
              ))}
            </ul>
          )}
        </>
      )}

      <h3 className="swap-head">Your page, line by line</h3>
      <p>The crossed out lines could be anyone’s. If I got one wrong, tap it.</p>
      <ul className="swap-lines">
        {lines.map((l) => (
          <li key={l.id}>
            {l.kind === "must" ? (
              <p className="is-must">
                {l.text} <small>Keep this one. It probably has to be there.</small>
              </p>
            ) : (
              <button
                type="button"
                className={l.kind === "anyone" ? "is-anyone" : ""}
                aria-pressed={l.kind === "anyone"}
                onClick={() => set(l.id, l.kind === "anyone" ? "yours" : "anyone")}
              >
                {l.kind === "anyone" ? <s>{l.text}</s> : l.text}
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
