import { NextRequest, NextResponse } from "next/server";
import { classifyContact, escapeHtml } from "@/lib/contact-spam";
import { saveFlaggedContact } from "@/lib/supabase";

const EMAIL_RE = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
const MAX_NAME = 120;
const MAX_REACH = 254;
const MAX_WEBSITE = 300;
const MAX_MESSAGE = 10_000;

/** A phone number: at least 8 digits, with only the usual punctuation around them. */
function isPhone(value: string): boolean {
  return /^[+()\d\s.-]+$/.test(value) && value.replace(/\D/g, "").length >= 8;
}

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
    // One field takes either an email or a phone number.
    const reach = text(body?.reach).replace(/\s+/g, " ");
    const website = text(body?.website);
    const message = text(body?.message);

    if (!reach || !message) {
      return NextResponse.json(
        { error: "Tell me what you do, and add an email or phone number." },
        { status: 400 },
      );
    }
    if (name.length > MAX_NAME || website.length > MAX_WEBSITE || message.length > MAX_MESSAGE) {
      return NextResponse.json({ error: "That message is too long to send." }, { status: 400 });
    }
    const email = EMAIL_RE.test(reach) ? reach : "";
    if (reach.length > MAX_REACH || (!email && !isPhone(reach))) {
      return NextResponse.json({ error: "Please check your email or phone number." }, { status: 400 });
    }
    const sender = name || reach;

    const spam = classifyContact({
      name,
      email,
      message,
      honeypot: text(body?.company_website),
      offSite: isOffSite(req),
    });

    if (spam.verdict === "spam") {
      const saved = await saveFlaggedContact({
        name: sender,
        email: reach,
        reason: "website",
        message: website ? `${message}\n\nWebsite: ${website}` : message,
        spam_reasons: spam.reasons,
      });
      // Only skip the email once a copy is safely stored; otherwise send it tagged.
      if (saved) return NextResponse.json({ success: true, counted: false });
    }

    const flagged = spam.verdict !== "ok";
    const safeName = escapeHtml(sender);
    const safeReach = escapeHtml(reach);
    const reachHref = email ? `mailto:${safeReach}` : `tel:${reach.replace(/[^+\d]/g, "")}`;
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
        <h2 style="color: #0b5a66; margin-bottom: 4px;">New message from eitangorodetsky.com</h2>
        <p style="color: #666; margin-top: 0; font-size: 14px;">Via the contact form</p>
        ${spamNote}
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; font-weight: 600; width: 120px; color: #444;">Name</td>
            <td style="padding: 8px 0;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #444;">${email ? "Email" : "Phone"}</td>
            <td style="padding: 8px 0;"><a href="${reachHref}" style="color: #0b5a66;">${safeReach}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #444;">Website</td>
            <td style="padding: 8px 0;">${website ? escapeHtml(website) : "None given"}</td>
          </tr>
        </table>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
        <h3 style="margin-bottom: 8px; color: #444;">What they do</h3>
        <p style="line-height: 1.7; white-space: pre-wrap;">${escapeHtml(message)}</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
        <p style="font-size: 12px; color: #999;">Sent from eitangorodetsky.com contact form.${email ? ` Reply to this email to answer ${safeName}.` : ""}</p>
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
        ...(email ? { reply_to: email } : {}),
        subject: `${flagged ? "[Possible spam] " : ""}[eitangorodetsky.com] New message from ${sender}`,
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
