"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ShareButton from "@/components/free-tools/ShareButton";
import Stage from "@/components/lights/Stage";
import { trackTool } from "@/lib/analytics";
import { SUBJECT, THINGS, writeEmail, type Answer } from "@/lib/free-tools/own";

const TOOL = "what-do-you-own";

/**
 * We promise that nothing people type is sent. data-clarity-mask keeps their
 * answers and names out of Clarity's session recordings, so every screen after
 * the first one needs it. The email never goes in a link's address, because
 * Clarity and Google Analytics read those.
 */
export default function WhatDoYouOwn() {
  const [answers, setAnswers] = useState<Answer[] | null>(null);
  const [who, setWho] = useState({ them: "", me: "", email: "" });
  const [said, setSaid] = useState("");
  const top = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const finished = useRef(false);

  // Each new screen starts at its top, with the keyboard and the screen reader on its heading.
  const at = answers?.length ?? -1;
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) return;
    top.current?.scrollIntoView({ block: "start" });
    heading.current?.focus({ preventScroll: true });
  }, [at]);

  const go = (next: Answer[] | null) => {
    moved.current = true;
    setSaid("");
    setAnswers(next);
  };

  if (!answers) {
    return (
      <section className="on-dark" ref={top}>
        <Stage scene={["key"]} label="A closed door and a key, made of small lights">
          <div className="step">
            <h1 className="display display-1" ref={heading} tabIndex={-1}>
              What do you own?
            </h1>
            <p>Your website, your Google accounts, your phone number. If you left your agency tomorrow, what would stay with you?</p>
            <p>Answer seven questions. Then I’ll write the email that asks them for whatever is missing.</p>
            <div className="actions">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  trackTool(TOOL, "start");
                  finished.current = false;
                  go([]);
                }}
              >
                Start
              </button>
            </div>
          </div>
        </Stage>
      </section>
    );
  }

  if (answers.length < THINGS.length) {
    const thing = THINGS[at];
    const give = (a: Answer) => {
      if (at === THINGS.length - 1 && !finished.current) {
        finished.current = true;
        trackTool(TOOL, "finish");
      }
      go([...answers, a]);
    };
    return (
      <section className="play on-dark" ref={top} data-clarity-mask="true">
        <ol className="call-lights" aria-label={`Question ${at + 1} of ${THINGS.length}`}>
          {THINGS.map((t, i) => (
            <li key={t.id} className={i === at ? "is-now" : answers[i] === "yes" ? "is-lit" : answers[i] ? "is-out" : ""} />
          ))}
        </ol>
        <h1 className="display play-line" ref={heading} tabIndex={-1}>
          {thing.question}
        </h1>
        <p className="play-sub">{thing.why}</p>
        <div className="play-replies own-replies">
          <button type="button" className="tool-choice" onClick={() => give("yes")}>
            Yes
          </button>
          <button type="button" className="tool-choice" onClick={() => give("no")}>
            No
          </button>
          <button type="button" className="tool-choice" onClick={() => give("unsure")}>
            I’m not sure
          </button>
          {thing.none && (
            <button type="button" className="tool-choice" onClick={() => give("none")}>
              {thing.none}
            </button>
          )}
        </div>
        <h2 className="tool-ask">How to check</h2>
        <p className="own-check">{thing.check}</p>
        <div className="actions">
          <button type="button" className="plain" onClick={() => go(at ? answers.slice(0, -1) : null)}>
            Back
          </button>
        </div>
      </section>
    );
  }

  const of = (a: Answer) => THINGS.filter((_, i) => answers[i] === a);
  const yours = of("yes");
  const missing = THINGS.filter((_, i) => answers[i] === "no" || answers[i] === "unsure");
  const unsure = of("unsure").length;
  const total = yours.length + missing.length;
  const email = writeEmail(answers, who, new Date());

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setSaid("Copied. Paste it in an email.");
    } catch {
      setSaid("I couldn’t copy it. Select the text and copy it yourself.");
    }
  };
  const open = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(email.replace(/\n/g, "\r\n"))}`;
    setSaid("If nothing opened, copy it instead.");
  };
  const field = (key: keyof typeof who) => ({
    value: who[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      setSaid("");
      setWho({ ...who, [key]: e.target.value });
    },
  });

  return (
    <section className="play on-dark" ref={top} data-clarity-mask="true">
      <h1 className="display" ref={heading} tabIndex={-1}>
        {!missing.length
          ? `You own all ${total === 7 ? "seven" : total}.`
          : yours.length
            ? `You own ${yours.length} of ${total}.`
            : unsure === total
              ? "You don’t know yet. Now you can ask."
              : "Nothing is yours yet, as far as you know."}
      </h1>
      <p className="play-sub">
        {!missing.length
          ? "Good. Write down where each login is, and tell one person you trust where the list is."
          : `${
              unsure && unsure < total ? `You’re not sure about ${unsure === 1 ? "one" : unsure}, so the email asks. ` : ""
            }You don’t need to explain why you want to know. It’s a normal thing to ask, and many agencies will just do it.`}
      </p>

      {missing.length > 0 && (
        <>
          <h2 className="swap-head">Your email</h2>
          <form className="swap-form own-form" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="own-them">Who is it to?</label>
              <input id="own-them" autoComplete="off" maxLength={60} placeholder="Their first name" {...field("them")} />
            </div>
            <div>
              <label htmlFor="own-me">Your name</label>
              <input id="own-me" autoComplete="name" maxLength={60} {...field("me")} />
            </div>
            <div>
              <label htmlFor="own-email">Email for the logins</label>
              <input id="own-email" type="email" autoComplete="email" maxLength={120} {...field("email")} />
            </div>
          </form>
          <p className="swap-note">What you type stays in your browser. I don’t see it, and nothing is saved.</p>
          <div className="own-mail">
            <p className="own-subject">{SUBJECT}</p>
            <p>{email}</p>
          </div>
          <div className="actions">
            <button type="button" className="btn" onClick={copy}>
              Copy the email
            </button>
            <button type="button" className="plain" onClick={open}>
              Open it in my email
            </button>
            <span role="status" className="tool-said">
              {said}
            </span>
          </div>

          <h2 className="swap-head">If they don’t help</h2>
          <dl className="swap-fixes">
            {missing.map((t) => (
              <div key={t.id}>
                <dt>{t.name}</dt>
                <dd>
                  {t.stuck}
                  {t.link && (
                    <a className="own-link" href={t.link.href} target="_blank" rel="noopener noreferrer">
                      {t.link.label}
                    </a>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </>
      )}

      {yours.length > 0 && missing.length > 0 && (
        <>
          <h2 className="swap-head">Already yours</h2>
          <ul className="swap-both">
            {yours.map((t) => (
              <li key={t.id}>{t.name}</li>
            ))}
          </ul>
        </>
      )}

      <h2 className="swap-head">Before you leave them</h2>
      <p className="own-check">
        Get everything first, and give notice after. <Link href="/writing/leave-your-agency">Here’s the order</Link>. Not sure if you want to
        leave? <Link href="/writing/one-number-to-ask-your-agency">Ask them for one number</Link>.
      </p>
      <div className="actions">
        <ShareButton
          tool={TOOL}
          path="/free-tools/what-do-you-own"
          label="Send it to someone"
          text="Do you own your website, or does your agency? Seven questions, and it writes the email for you:"
        />
        <button type="button" className="plain" onClick={() => go(answers.slice(0, -1))}>
          Back
        </button>
        <button
          type="button"
          className="plain"
          onClick={() => {
            setWho({ them: "", me: "", email: "" });
            go(null);
          }}
        >
          Start again
        </button>
      </div>
    </section>
  );
}
