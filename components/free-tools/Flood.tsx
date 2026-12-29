"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import ShareButton from "@/components/free-tools/ShareButton";
import { trackTool } from "@/lib/analytics";
import { FULL, LESSONS, NUMBER, TILES, clock, depth, friend, level, say } from "@/lib/free-tools/flood";

type Page = "home" | "about" | "services" | "contact";
type Box = null | "cookies" | "partners" | "news" | "rate" | "chat" | "pipes" | "call";
type Over = null | "won" | "lost";

const ART: Record<string, ReactNode> = {
  elbow: (
    <>
      <path d="M8 22h22a10 10 0 0 1 10 10v24" stroke="#7d8a93" strokeWidth="13" fill="none" />
      <path d="M12 12v20M30 50h20" stroke="#515c63" strokeWidth="6" />
    </>
  ),
  straight: (
    <>
      <path d="M4 32h56" stroke="#b06a3a" strokeWidth="13" />
      <path d="M16 22v20M48 22v20" stroke="#7d451f" strokeWidth="6" />
    </>
  ),
  tee: (
    <>
      <path d="M4 24h56M32 24v36" stroke="#7d8a93" strokeWidth="13" />
      <path d="M10 14v20M54 14v20M22 54h20" stroke="#515c63" strokeWidth="6" />
    </>
  ),
  snake: (
    <>
      <path d="M8 50c10 6 14-10 24-6s14-6 6-12-18 2-20-8 14-14 28-10" stroke="#3f8f3a" strokeWidth="10" fill="none" strokeLinecap="round" />
      <circle cx="46" cy="12" r="2" fill="#111" />
      <path d="M52 15l8 1" stroke="#d3212c" strokeWidth="2" />
    </>
  ),
  pasta: (
    <>
      <path d="M12 46c0-34 40-34 40 0" stroke="#f0bd4e" strokeWidth="15" fill="none" />
      <path d="M12 44v5M52 44v5" stroke="#9c6a10" strokeWidth="8" />
    </>
  ),
  flute: (
    <>
      <path d="M6 54L58 10" stroke="#c9ccd2" strokeWidth="9" strokeLinecap="round" />
      <path d="M22 41l1-1M30 34l1-1M38 27l1-1M46 20l1-1" stroke="#333" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
};

/** A terrible plumber's website, and water that keeps rising until you find the phone number. */
export default function Flood() {
  const [run, setRun] = useState(0);
  const [page, setPage] = useState<Page>("home");
  const [box, setBox] = useState<Box>(null);
  const [over, setOver] = useState<Over>(null);
  const [said, setSaid] = useState("");
  const [wrong, setWrong] = useState(0);
  const [secs, setSecs] = useState(0);
  const [beat, setBeat] = useState<number | null>(null);
  const [chat, setChat] = useState(0);
  const [found, setFound] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [ring, setRing] = useState(0);
  const [rated, setRated] = useState(false);
  const [fixed, setFixed] = useState(false);
  const t0 = useRef(0);
  const site = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const playing = run > 0 && !over;
  const water = level(secs, wrong);

  useEffect(() => setBeat(friend(new URLSearchParams(window.location.search).get("t"))), []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setSecs((performance.now() - t0.current) / 1000), 200);
    return () => clearInterval(id);
  }, [playing, run]);

  // On the phone with the plumber, the water waits. Everywhere else it can win.
  useEffect(() => {
    if (playing && water >= 1 && box !== "call") {
      setOver("lost");
      trackTool("call-the-plumber", "finish");
    }
  }, [playing, water, box]);

  useEffect(() => {
    if (box) boxRef.current?.focus({ preventScroll: true });
  }, [box, ring]);

  useEffect(() => {
    if (!over) return;
    top.current?.scrollIntoView({ block: "start", behavior: "instant" });
    head.current?.focus({ preventScroll: true });
  }, [over]);

  // Later boxes come by themselves, one time each.
  useEffect(() => {
    if (!run) return;
    const id = setTimeout(() => setBox("cookies"), 900);
    return () => clearTimeout(id);
  }, [run]);

  const start = () => {
    setPage("home"); setBox(null); setOver(null); setSaid(""); setWrong(0); setSecs(0); setChat(0);
    setFound(false); setPicked([]); setRing(0); setRated(false); setFixed(false);
    t0.current = performance.now();
    setRun((r) => r + 1);
    trackTool("call-the-plumber", "start");
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start", behavior: "instant" }));
  };
  const splash = (line: string) => { setWrong((w) => w + 1); setSaid(line); };
  const close = () => { setBox(null); setSaid(""); };
  const afterCookies = () => { setSaid(""); setBox(null); setTimeout(() => setBox((b) => b ?? "news"), 1100); };
  const go = (to: Page) => {
    setPage(to); setSaid("");
    if (site.current) site.current.scrollTop = 0;
    if (to === "contact" && !rated) { setRated(true); setBox("rate"); }
  };
  const call = () => { setBox("call"); setRing(0); setSaid(""); setTimeout(() => setRing(1), 1900); };
  const answer = () => { setRing(2); };
  const win = () => { setOver("won"); trackTool("call-the-plumber", "finish"); };

  if (!run)
    return (
      <section className="flood on-dark" ref={top}>
        <div className="flood-intro">
          <h1 className="display display-1">Your toilet is overflowing.</h1>
          <p className="lead">Dave the plumber can help. The number is somewhere on Dave’s website. Find it before the water gets to the top.</p>
          {beat && <p className="flood-beat">Your friend found it in {say(beat)}.</p>}
          <div className="actions">
            <button type="button" className="btn" onClick={start}>
              Open Dave’s website
            </button>
          </div>
        </div>
        <i className="flood-water is-still" aria-hidden="true" />
      </section>
    );

  if (over) {
    const t = Math.floor(secs);
    const d = depth(water);
    const text = over === "won" ? `I found the plumber’s number in ${clock(t)}, with ${d.words}. Can you?` : "The water won. I couldn’t find the plumber’s phone number on the plumber’s own website. Can you?";
    return (
      <section className="flood on-dark" ref={top}>
        <div className="flood-intro">
          <h2 className="display display-1" ref={head} tabIndex={-1}>
            {over === "won" ? `You got Dave in ${clock(t)}.` : "The water won."}
          </h2>
          <p className="lead">
            {over === "won" ? `And you were standing ${d.words === "a wet floor" ? "on" : "in"} ${d.words.replace("over my", "over your").replace("to my", "to your")}. ` : "You looked for two minutes. How long would you stay in real life? "}
            {over === "won" && beat ? (t < beat ? `Your friend needed ${say(beat - t)} more.` : t > beat ? `Your friend was ${say(t - beat)} faster.` : "Exactly like your friend.") : ""}
          </p>
          <div className="actions">
            <ShareButton tool="call-the-plumber" text={text} path={over === "won" && t >= 5 && t < FULL ? `/free-tools/call-the-plumber?t=${t}` : "/free-tools/call-the-plumber"} label="Send the flood to a friend" />
            <button type="button" className="plain" onClick={start}>
              Try again
            </button>
          </div>
        </div>
        <div className="flood-fixed">
          <h2 className="display">Now try Dave’s new website.</h2>
          <div className="flood-new">
            <p className="flood-new-name">Dave the plumber</p>
            <p className="flood-new-big">Water everywhere? Turn the small tap behind the toilet to the right. Then call me.</p>
            <button type="button" onClick={() => setFixed(true)}>
              Call {NUMBER}
            </button>
            <p role="status">{fixed ? "“Dave speaking. I’m 20 minutes away.”" : "I answer until 9 at night."}</p>
          </div>
          <p className="play-sub">{fixed ? "One tap. That’s the whole website, for someone with a wet floor." : "It’s the same Dave. Tap the number."}</p>
        </div>
        <div className="flood-lessons">
          <h2 className="display">What was in your way?</h2>
          <dl className="say">
            {LESSONS.map(([was, now]) => (
              <div key={was}>
                <dt>{was}</dt>
                <dd>{now}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    );
  }

  const dialog = (label: string, kind: string, children: ReactNode) => (
    <div className={`dave-box is-${kind}`} role="dialog" aria-label={label} ref={boxRef} tabIndex={-1}>
      {children}
    </div>
  );

  return (
    <section className="flood is-playing on-dark" ref={top}>
      <div className="flood-bar">
        <span role="timer" aria-label="Time">{clock(secs)}</span>
        <span role="status">{depth(water).over}</span>
      </div>
      <div className="dave" data-clarity-mask="true">
        <div className="dave-site" ref={site} inert={box !== null}>
          <header>
            <p className="dave-logo">Dave’s Plumbing Solutions</p>
            <p className="dave-tag">Your trusted partner in quality pipe solutions</p>
            <nav aria-label="Dave’s website">
              {(["home", "about", "services", "contact"] as const).map((p) => (
                <button key={p} type="button" aria-current={page === p ? "page" : undefined} onClick={() => go(p)}>
                  {p === "home" ? "Home" : p === "about" ? "About us" : p === "services" ? "Services" : "Contact"}
                </button>
              ))}
            </nav>
          </header>
          {page === "home" && (
            <>
              <div className="dave-hero">
                <p>Welcome to our website!</p>
                <button type="button" onClick={() => go("about")}>Learn more</button>
              </div>
              <div className="dave-text">
                <h3>Excellence in motion</h3>
                <p>At Dave’s Plumbing Solutions we are passionate about pipes. We pride ourselves on going above and beyond, every step of the way.</p>
                <p className="dave-shake">★★★★★ “Good.”</p>
                <h3>Our values</h3>
                <ul><li>Water</li><li>Integrity</li><li>Integrity of water</li></ul>
                <p>You are visitor number 0000418</p>
              </div>
              <footer className="dave-foot">
                <p>© 2009 Dave’s Plumbing Solutions</p>
                {found ? (
                  <button type="button" className="dave-number" onClick={call}>{NUMBER}</button>
                ) : (
                  <button type="button" className="dave-show" onClick={() => { setPicked([]); setBox(chat === 0 ? "chat" : "pipes"); setSaid(""); }}>
                    Phone: 04<span>91 570</span> <u>show number</u>
                  </button>
                )}
              </footer>
            </>
          )}
          {page === "about" && (
            <div className="dave-text">
              <h3>Our story</h3>
              <p>It all began in 1987, when a young Dave looked at a tap and felt something.</p>
              <p>Since then our journey has taken us from pipes to larger pipes. Today we are more than a plumber. We are a family. Of plumbers.</p>
              <p>Want to talk? Our friendly team is only a call away! Please see <button type="button" className="dave-link" onClick={() => go("contact")}>our Contact page</button> for how to contact us.</p>
            </div>
          )}
          {page === "services" && (
            <div className="dave-text">
              <h3>Our solutions</h3>
              <ul className="dave-cards">
                {["Pipe solutions", "Water solutions", "Solution solutions", "Overflowing toilets"].map((s) => (
                  <li key={s}>
                    <button type="button" onClick={() => (s === "Overflowing toilets" ? go("contact") : splash("This page is coming soon."))}>{s}</button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {page === "contact" && (
            <form className="dave-text" noValidate onSubmit={(e) => { e.preventDefault(); splash("Please fill in your fax number. We answer in 3 to 5 working days."); }}>
              <h3>We’d love to hear from you!</h3>
              {["Title", "First name", "Middle name", "Fax number", "Name of your first pipe"].map((f) => (
                <label key={f}>{f} *<input type="text" autoComplete="off" maxLength={40} /></label>
              ))}
              <label>Which best describes your water? *
                <select defaultValue=""><option value="">Please choose</option><option>Wet</option><option>Very wet</option><option>Other</option></select>
              </label>
              <button type="submit">Submit enquiry</button>
              <p>Rather call? Our number is at the bottom of our <button type="button" className="dave-link" onClick={() => go("home")}>home page</button>.</p>
            </form>
          )}
          <div aria-hidden="true" style={{ height: (site.current?.clientHeight ?? 0) * water }} />
        </div>

        {box === "cookies" && dialog("Cookies", "cookies", (
          <>
            <p><b>We care about your privacy.</b> We and our 1,143 partners use cookies to remember that you have a toilet.</p>
            <div>
              <button type="button" className="big" onClick={afterCookies}>Accept all</button>
              <button type="button" className="small" onClick={() => setBox("partners")}>Choose one by one</button>
            </div>
          </>
        ))}
        {box === "partners" && dialog("Our partners", "cookies", (
          <>
            <p><b>Partner 1 of 1,143</b><br />Big Bath International</p>
            <div>
              <button type="button" className="small" onClick={() => splash("Saved. 1,142 to go.")}>Say no</button>
              <button type="button" className="big" onClick={afterCookies}>Fine, accept all</button>
            </div>
          </>
        ))}
        {box === "news" && dialog("Newsletter", "news", (
          <>
            <button type="button" className="x" aria-label="Close" onClick={close}>×</button>
            <p className="huge">WAIT!</p>
            <p>Get 10% off your next flood.</p>
            <button type="button" className="big" onClick={() => splash("Thank you! Now check your email, on your phone, under the water.")}>Yes, I love floods</button>
            <button type="button" className="small" onClick={close}>No thanks, I prefer to pay more</button>
          </>
        ))}
        {box === "rate" && dialog("Survey", "news", (
          <>
            <p><b>Before you contact us:</b> how likely are you to tell a friend about this website?</p>
            <div className="rate">
              {Array.from({ length: 10 }, (_, i) => (
                <button key={i} type="button" aria-label={`${i + 1} out of 10`} onClick={() => (i < 8 ? splash("Are you sure? Most people say 10.") : close())}>{i + 1}</button>
              ))}
            </div>
          </>
        ))}
        {box === "chat" && dialog("Chat", "chat", (
          <>
            <p className="who">Flo, virtual assistant</p>
            <p>Hi! I see you want our phone number. I can help with that. What’s your question about?</p>
            {chat === 0 && (
              <div className="stack">
                <button type="button" onClick={() => splash("Flo: Great! Phone numbers are numbers you can phone.")}>The phone number</button>
                <button type="button" onClick={() => splash("Flo: I found 0 articles about toilets.")}>My toilet</button>
                <button type="button" className="small" onClick={() => { setChat(1); setSaid(""); setBox("pipes"); }}>Close chat</button>
              </div>
            )}
          </>
        ))}
        {box === "pipes" && dialog("Tap every pipe", "pipes", (
          <>
            <p><b>To see the number, prove you’re not a robot.</b><br />Tap every pipe.</p>
            <div className="grid">
              {TILES.map((t) => (
                <button key={t.id} type="button" aria-label={{ elbow: "Bent pipe", straight: "Copper pipe", tee: "Pipe with three ends", snake: "Snake", pasta: "Macaroni", flute: "Flute" }[t.id]} aria-pressed={picked.includes(t.id)}
                  onClick={() => {
                    if (!t.pipe) return splash(t.wrong);
                    if (picked.includes(t.id)) return;
                    const next = [...picked, t.id];
                    setPicked(next); setSaid("");
                    if (next.length === TILES.filter((x) => x.pipe).length) { setFound(true); setTimeout(call, 700); }
                  }}>
                  <svg viewBox="0 0 64 64" aria-hidden="true">{ART[t.id]}</svg>
                </button>
              ))}
            </div>
            {found && <p className="big-number">{NUMBER}</p>}
          </>
        ))}
        {box === "call" && dialog("Phone call", "call", (
          <>
            <p className="who">{NUMBER}</p>
            {ring === 0 && <p className="huge">Calling…</p>}
            {ring === 1 && (
              <>
                <p className="huge">“Hi! For our phone number, please visit our website.”</p>
                <button type="button" className="big" onClick={answer}>Stay on the line</button>
              </>
            )}
            {ring === 2 && (
              <>
                <p className="huge">“Hello, it’s Dave! Turn the small tap behind the toilet to the right. I’m on my way.”</p>
                <button type="button" className="big" onClick={win}>Turn the tap</button>
              </>
            )}
          </>
        ))}
        {said && <p className="dave-said" role="alert">{said}</p>}
        <i className="flood-water" aria-hidden="true" style={{ height: `${water * 100}%` }} />
      </div>
    </section>
  );
}
