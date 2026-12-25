import { NextRequest, NextResponse } from "next/server";
import { classifyContact, escapeHtml } from "@/lib/contact-spam";
import { saveFlaggedContact } from "@/lib/supabase";

const EMAIL_RE = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 10_000;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Browsers always send Origin on this request; scripts posting directly rarely do. */
function isOffSite(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host !== req.headers.get("host");
  } catch {
    return true;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = text(body?.name).replace(/\s+/g, " ");
    const email = text(body?.email);
    const reason = text(body?.reason);
    const message = text(body?.message);

    if (!name || !email || !reason || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }
    if (name.length > MAX_NAME || message.length > MAX_MESSAGE) {
      return NextResponse.json({ error: "That message is too long to send." }, { status: 400 });
    }
    if (email.length > MAX_EMAIL || !EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const reasonLabels: Record<string, string> = {
      advisory: "Advisory / Consulting",
      speaking: "Speaking / Podcast",
      collaborate: "Collaboration",
      hello: "Just saying hello",
    };
    if (!Object.hasOwn(reasonLabels, reason)) {
      return NextResponse.json({ error: "Please choose a reason." }, { status: 400 });
    }
    const reasonLabel = reasonLabels[reason];

    const spam = classifyContact({
      name,
      email,
      message,
      honeypot: text(body?.company_website),
      offSite: isOffSite(req),
    });

    if (spam.verdict === "spam") {
      const saved = await saveFlaggedContact({
        name,
        email,
        reason,
        message,
        spam_reasons: spam.reasons,
      });
      // Only skip the email once a copy is safely stored; otherwise send it tagged.
      if (saved) return NextResponse.json({ success: true, counted: false });
    }

    const flagged = spam.verdict !== "ok";
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const spamNote = flagged
      ? `<p style="background: #fff4d6; padding: 10px 12px; font-size: 13px;">Possible spam: ${escapeHtml(spam.reasons.join(", "))}</p>`
      : "";

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is not set");
      return NextResponse.json({ error: "Email service not configured." }, { status: 500 });
    }

    const html = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1a2733;">
        <h2 style="color: #1B5E8C; margin-bottom: 4px;">New message from eitangorodetsky.com</h2>
        <p style="color: #666; margin-top: 0; font-size: 14px;">Via the contact form</p>
        ${spamNote}
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; font-weight: 600; width: 120px; color: #444;">Name</td>
            <td style="padding: 8px 0;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #444;">Email</td>
            <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #1B5E8C;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #444;">Reason</td>
            <td style="padding: 8px 0;">${reasonLabel}</td>
          </tr>
        </table>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
        <h3 style="margin-bottom: 8px; color: #444;">Message</h3>
        <p style="line-height: 1.7; white-space: pre-wrap;">${escapeHtml(message)}</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
        <p style="font-size: 12px; color: #999;">Sent from eitangorodetsky.com contact form · Reply directly to this email to respond to ${safeName}.</p>
      </div>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Contact Form <noreply@eitangorodetsky.com>",
        to: ["eitangorodetsky@gmail.com"],
        reply_to: email,
        subject: `${flagged ? "[Possible spam] " : ""}[eitangorodetsky.com] ${reasonLabel} — ${name}`,
        html,
      }),
    });

    if (!res.ok) {
      const error = await res.text();
      console.error("Resend API error:", error);
      return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
    }

    return NextResponse.json({ success: true, counted: !flagged });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
