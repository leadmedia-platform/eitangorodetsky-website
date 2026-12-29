"use client";

import { useEffect, useRef, useState } from "react";
import { trackCTAClick, trackContactSubmit } from "@/lib/analytics";
import { AMBER, MINT, pen, type Dot } from "@/lib/lights/core";
import type { Lang } from "@/lib/i18n";
import { whatsappHref } from "@/lib/whatsapp";

const WATER_W = 1520;
const WATER_H = 1060;
const DROP_MS = 1700;

/** Rings of light on water. Every letter typed drops a new one in. */
function useWater() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drops = useRef<number[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dot[] = [];
    let raf = 0;
    let stopped = false;

    const frame = (t: number) => {
      const box = canvas.getBoundingClientRect();
      if (box.bottom <= 0 || box.top >= window.innerHeight) return;
      const c = pen(canvas, WATER_W, WATER_H);
      drops.current = drops.current.filter((d) => t - d < DROP_MS);
      for (const d of dots) {
        const w = d.w ?? 0;
        let y = d.y - 430 + (still ? 0 : Math.sin(w / 46 - t / 620) * 9);
        let glow = 0;
        for (const at of drops.current) {
          const age = t - at;
          const g = Math.exp(-(((w - age * 0.5) / 58) ** 2)) * (1 - age / DROP_MS);
          if (g > 0) {
            y -= g * 34;
            glow += g;
          }
        }
        c.fillStyle = d.c || glow > 0.35 ? AMBER : MINT;
        c.globalAlpha = Math.min(1, d.a * 0.8 + glow * 0.6);
        c.beginPath();
        c.arc(d.x, y, d.r + Math.min(3, glow * 3), 0, 6.29);
        c.fill();
      }
    };
    const loop = (t: number) => {
      frame(t);
      raf = requestAnimationFrame(loop);
    };
    const redraw = () => frame(0);

    import("@/lib/lights/shapes").then(({ ripples }) => {
      if (stopped) return;
      dots = ripples(6400);
      if (still) {
        redraw();
        window.addEventListener("resize", redraw);
      } else {
        raf = requestAnimationFrame(loop);
      }
    });
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", redraw);
    };
  }, []);

  const drop = () => {
    drops.current = [...drops.current.slice(-7), performance.now()];
  };
  return { canvasRef, drop };
}

const EMPTY = { name: "", reach: "", message: "", website: "", company_website: "" };

const WORDS = {
  en: {
    water: "Ripples on dark water, made of small lights. Every letter you type sends out a new one",
    heading: "Tell me what you do.",
    lead: "And which clients you want more of.",
    sent: "Thank you. I’ll write back to you.",
    name: "Your name",
    reach: "Email or phone",
    message: "What do you do?",
    website: "Your website, if you have one",
    whatsapp: "Send it on WhatsApp",
    email: "Send it as an email",
    sending: "Sending…",
    needMessage: "Tell me a little about what you do first.",
    needReach: "Add an email or phone number, so I can write back.",
    failed: "Something went wrong. Please try again.",
    offline: "Network error. Please check your connection and try again.",
    hi: "Hi Eitan.",
    hiName: (name: string) => `Hi Eitan, I’m ${name}.`,
    myWebsite: "My website:",
    reachMe: "You can reach me on",
  },
  he: {
    water: "אדוות על מים כהים, עשויות מאורות קטנים. כל אות שמקלידים שולחת עוד אחת",
    heading: "ספרו לי מה אתם עושים.",
    lead: "ומאיזה לקוחות אתם רוצים עוד.",
    sent: "תודה. אחזור אליכם.",
    name: "השם שלכם",
    reach: "מייל או טלפון",
    message: "מה אתם עושים?",
    website: "האתר שלכם, אם יש",
    whatsapp: "לשלוח בוואטסאפ",
    email: "לשלוח במייל",
    sending: "שולח…",
    needMessage: "קודם ספרו לי קצת מה אתם עושים.",
    needReach: "צריך מייל או טלפון, כדי שאוכל לחזור אליכם.",
    failed: "משהו השתבש. נסו שוב.",
    offline: "אין חיבור. בדקו את האינטרנט ונסו שוב.",
    hi: "היי איתן.",
    hiName: (name: string) => `היי איתן, השם שלי ${name}.`,
    myWebsite: "האתר שלי:",
    reachMe: "אפשר לחזור אליי:",
  },
};

export default function ContactForm({ lang = "en" }: { lang?: Lang }) {
  const words = WORDS[lang];
  const { canvasRef, drop } = useWater();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [hint, setHint] = useState("");

  const field = (key: keyof typeof EMPTY) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      drop();
      setHint("");
      setForm({ ...form, [key]: e.target.value });
    },
  });

  const whatsappText = [
    form.name.trim() ? words.hiName(form.name.trim()) : words.hi,
    form.message.trim(),
    form.website.trim() && `${words.myWebsite} ${form.website.trim()}`,
    form.reach.trim() && `${words.reachMe} ${form.reach.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  // The typed words never go in the link itself: Clarity and Google Analytics read link addresses.
  const openWhatsapp = (e: React.MouseEvent) => {
    e.preventDefault();
    trackCTAClick("whatsapp", lang === "he" ? "/he/contact" : "/contact", "whatsapp");
    const url = whatsappHref(whatsappText);
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    else window.location.href = url; // In-app browsers can refuse a new tab.
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.message.trim()) return setHint(words.needMessage);
    if (!form.reach.trim()) return setHint(words.needReach);
    setStatus("loading");
    setHint("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        // The API answers in English. In Hebrew, a 400 that gets past the checks above
        // means the email or phone number isn't valid.
        if (lang === "he") setHint(res.status === 400 ? "בדקו את המייל או את הטלפון." : words.failed);
        else setHint(data.error ?? words.failed);
        setStatus("error");
        return;
      }
      // The server decides whether this was a real enquiry; only those are counted.
      if (data.counted !== false) trackContactSubmit("website");
      setStatus("success");
    } catch {
      setHint(words.offline);
      setStatus("error");
    }
  };

  return (
    <div className="talk">
      <div className="talk-water">
        <canvas
          ref={canvasRef}
          width={WATER_W}
          height={WATER_H}
          role="img"
          aria-label={words.water}
        />
      </div>
      <div className="talk-form">
        <h1 className="display display-1">{words.heading}</h1>
        <p className="lead">{words.lead}</p>
        {status === "success" ? (
          <p className="talk-sent" role="status">
            {words.sent}
          </p>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {/* Spam trap: off-screen and skipped by keyboard, screen readers and autofill. */}
            <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="company_website">Leave this empty</label>
              <input
                id="company_website"
                name="company_website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                data-1p-ignore
                data-lpignore="true"
                value={form.company_website}
                onChange={(e) => setForm({ ...form, company_website: e.target.value })}
              />
            </div>
            <div className="talk-pair">
              <div>
                <label htmlFor="name">{words.name}</label>
                <input id="name" name="name" autoComplete="name" maxLength={120} {...field("name")} />
              </div>
              <div>
                <label htmlFor="reach">{words.reach}</label>
                <input id="reach" name="reach" maxLength={254} dir="auto" {...field("reach")} />
              </div>
            </div>
            <label htmlFor="message">{words.message}</label>
            <textarea id="message" name="message" rows={4} maxLength={9000} {...field("message")} />
            <label htmlFor="website">{words.website}</label>
            <input
              id="website"
              name="website"
              inputMode="url"
              autoComplete="url"
              maxLength={300}
              dir="auto"
              {...field("website")}
            />
            <div className="actions">
              <a
                className="btn"
                href={whatsappHref(words.hi)}
                target="_blank"
                rel="noopener"
                onClick={openWhatsapp}
              >
                {words.whatsapp}
              </a>
              <button type="submit" className="plain" disabled={status === "loading"}>
                {status === "loading" ? words.sending : words.email}
              </button>
            </div>
            <p className="talk-hint" role="status">
              {hint}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
