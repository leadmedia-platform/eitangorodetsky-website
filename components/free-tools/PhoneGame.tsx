"use client";

import { useEffect, useRef, useState } from "react";
import ShareButton from "@/components/free-tools/ShareButton";
import Stage from "@/components/lights/Stage";
import { trackTool } from "@/lib/analytics";
import { CALLS_PER_GAME, TRADES, type Caller, type Ending, type Outcome, type Trade } from "@/lib/free-tools/callers";

const PATH = "/free-tools/phone-is-ringing";

const RESULT: Record<Ending, string> = {
  yes: "They’re coming.",
  kind: "Not your client, and that’s fine.",
  gone: "They’re gone.",
};

function shuffle<T>(list: readonly T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

interface Game {
  trade: Trade;
  /** The callers, with their replies already mixed. */
  calls: Caller[];
}

const mixed = (caller: Caller): Caller => ({ ...caller, replies: shuffle(caller.replies) as Caller["replies"] });

/** A new game, or the same five callers a friend got (their link carries the numbers). */
function newGame(trade: Trade, order?: number[]): Game {
  const picks = order ?? shuffle(trade.callers.map((_, i) => i)).slice(0, CALLS_PER_GAME);
  return { trade, calls: picks.map((i) => mixed(trade.callers[i])) };
}

function readLink(): { trade: Trade; order: number[] } | null {
  const q = new URLSearchParams(window.location.search);
  const trade = TRADES.find((t) => t.id === q.get("t"));
  const order = (q.get("c") ?? "").split("").map(Number);
  const ok = order.length === CALLS_PER_GAME && new Set(order).size === CALLS_PER_GAME && order.every((n) => trade?.callers[n]);
  return trade && ok ? { trade, order } : null;
}

export default function PhoneGame() {
  const [game, setGame] = useState<Game | null>(null);
  const [answers, setAnswers] = useState<Outcome[]>([]);
  const [step, setStep] = useState<"ringing" | "talking" | "after">("ringing");
  const [invite, setInvite] = useState<ReturnType<typeof readLink>>(null);
  const top = useRef<HTMLDivElement>(null);
  const focus = useRef<HTMLHeadingElement>(null);

  useEffect(() => setInvite(readLink()), []);

  // Each new screen starts at its top, with the keyboard and the screen reader on its heading.
  const screen = `${game ? answers.length : "start"}-${step}`;
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!game) return;
    top.current?.scrollIntoView({ block: "start" });
    focus.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen]);

  const start = (trade: Trade, order?: number[]) => {
    trackTool("phone-is-ringing", "start");
    setGame(newGame(trade, order));
    setAnswers([]);
    setStep("ringing");
  };

  const give = (outcome: Outcome) => {
    setAnswers((a) => [...a, outcome]);
    setStep("after");
    if (answers.length + 1 === CALLS_PER_GAME) trackTool("phone-is-ringing", "finish");
  };

  if (!game) {
    return (
      <section className="on-dark" ref={top}>
        <Stage scene={["phone"]} label="A phone made of small lights, with one amber light on it">
          <div className="step">
            <h1 className="display display-1">The phone is ringing.</h1>
            <p>Five people call your business. Choose what you say, then hear what they were thinking.</p>
            {invite && (
              <div className="tool-choices">
                <p>Someone sent you their five callers.</p>
                <button type="button" className="btn" onClick={() => start(invite.trade, invite.order)}>
                  Answer the same calls
                </button>
              </div>
            )}
            <h2 className="tool-ask">What do you do?</h2>
            <div className="tool-choices">
              {TRADES.map((trade) => (
                <button key={trade.id} type="button" className="tool-choice" onClick={() => start(trade)}>
                  {trade.label}
                </button>
              ))}
            </div>
          </div>
        </Stage>
      </section>
    );
  }

  const { trade, calls } = game;
  const at = step === "after" ? answers.length - 1 : answers.length;
  const done = answers.length === CALLS_PER_GAME && step === "ringing";
  const lights = (
    <ol className="call-lights" aria-label={`Call ${Math.min(at + 1, CALLS_PER_GAME)} of ${CALLS_PER_GAME}`}>
      {calls.map((c, i) => (
        <li key={c.id} className={answers[i] ? (answers[i].end === "gone" ? "is-out" : "is-lit") : i === at ? "is-now" : ""} />
      ))}
    </ol>
  );

  if (done) {
    const kept = answers.filter((a) => a.end !== "gone").length;
    const lost = calls.find((_, i) => answers[i].end === "gone");
    const order = calls.map((c) => trade.callers.findIndex((x) => x.id === c.id)).join("");
    const text = lost
      ? `I kept ${kept} of 5 callers. This one hung up on me: “${lost.line}” What would you say?`
      : "I kept all 5 callers. Can you?";
    return (
      <section className="play on-dark" ref={top}>
        {lights}
        <h1 className="display" ref={focus} tabIndex={-1}>
          You kept {kept === 5 ? "all five" : `${kept} of 5`}.
        </h1>
        <p className="play-sub">
          {kept === 5
            ? "Now send it to whoever else picks up your phone."
            : kept >= 3
              ? "Send it to whoever else picks up your phone, and see who they keep."
              : "It’s easier here than on a ladder. Read what they were thinking and try again."}
        </p>
        <div className="actions">
          <ShareButton tool="phone-is-ringing" text={text} path={`${PATH}?t=${trade.id}&c=${order}`} label="Send them the same calls" />
          <button type="button" className="plain" onClick={() => start(trade)}>
            Play again
          </button>
          <button type="button" className="plain" onClick={() => setGame(null)}>
            Another kind of business
          </button>
        </div>
        <ul className="play-list">
          {calls.map((c, i) => (
            <li key={c.id}>
              <h2>{c.who}</h2>
              <p className="play-end">{RESULT[answers[i].end]}</p>
              <p>{c.keep}</p>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const call = calls[at];

  if (step === "after") {
    const got = answers[at];
    const last = answers.length === CALLS_PER_GAME;
    return (
      <section className="play on-dark" ref={top}>
        {lights}
        <h1 className="display" ref={focus} tabIndex={-1}>
          {RESULT[got.end]}
        </h1>
        <p className="play-sub">{got.then}</p>
        <figure className="play-thought">
          <figcaption>What they were thinking</figcaption>
          <blockquote>“{got.thought}”</blockquote>
        </figure>
        <p className="play-keep">{call.keep}</p>
        <div className="actions">
          <button type="button" className="btn" onClick={() => setStep("ringing")}>
            {last ? "See how you did" : "Next call"}
          </button>
        </div>
      </section>
    );
  }

  if (step === "talking") {
    return (
      <section className="play on-dark" ref={top}>
        {lights}
        <h1 className="display play-line" ref={focus} tabIndex={-1}>
          “{call.line}”
        </h1>
        <h2 className="tool-ask">What do you say?</h2>
        <div className="play-replies">
          {call.replies.map((r) => (
            <button key={r.say} type="button" className="tool-choice" onClick={() => give(r)}>
              “{r.say}”
            </button>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="play on-dark" ref={top}>
      {lights}
      <h1 className="display" ref={focus} tabIndex={-1}>
        {call.scene}
      </h1>
      <p className="play-sub play-ringing">
        <span aria-hidden="true" className="ring-light" />
        The phone is ringing.
      </p>
      <div className="actions">
        <button type="button" className="btn" onClick={() => setStep("talking")}>
          Answer
        </button>
        <button type="button" className="plain" onClick={() => give(call.miss)}>
          Let it ring
        </button>
      </div>
    </section>
  );
}
