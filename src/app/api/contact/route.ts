import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  detailRows,
  emailShell,
  emailStyles,
  escapeHtml,
  formatManilaTime,
} from "@/lib/email";
import { CONTACT_LIMITS } from "@/lib/contact";

// Per-instance limit: it resets on redeploy and isn't shared between server
// instances. It stops simple floods; use a shared store if abuse continues.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  if (hits.size > 1000) hits.clear();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(key, [...recent, now]);
  return false;
}

const reject = (message: string, status = 400) =>
  NextResponse.json({ success: false, message }, { status });

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return reject("Invalid request.");
    }

    // Honeypot: people never see this field, so only bots fill it in.
    if (body.website) {
      return NextResponse.json({ success: true });
    }

    const field = (value: unknown) => (typeof value === "string" ? value.trim() : "");
    const name = field(body.name);
    const email = field(body.email);
    const subject = field(body.subject) || "New message from your portfolio";
    const message = field(body.message);

    if (!name || !email || !message) {
      return reject("Name, email and message are required.");
    }
    if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
      return reject("Please enter a valid email address.");
    }
    const values = { name, email, subject, message };
    for (const [key, limit] of Object.entries(CONTACT_LIMITS)) {
      if (values[key as keyof typeof values].length > limit) {
        return reject(`The ${key} is too long (${limit} characters at most).`);
      }
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is not set in environment variables.");
      return reject("The contact form is unavailable right now. Please email me directly.", 500);
    }

    // Vercel sets these headers itself, so visitors can't forge them there.
    const ip =
      request.headers.get("x-real-ip") ??
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
      "unknown";
    if (isRateLimited(ip)) {
      return reject("Too many messages. Please try again in a few minutes.", 429);
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);
    const received = formatManilaTime();

    const resend = new Resend(apiKey);
    const recipientEmail = process.env.CONTACT_NOTIFICATION_EMAIL || "alexandertolosa45@gmail.com";

    const html = emailShell(
      `<h1 style="${emailStyles.heading}">${safeSubject}</h1>
       <p style="${emailStyles.body}white-space:pre-wrap;">${safeMessage}</p>
       ${detailRows([
         ["From", safeName],
         ["Email", `<a href="mailto:${safeEmail}" style="${emailStyles.link}">${safeEmail}</a>`],
         ["Received", received],
       ])}`,
      `Reply to this email to answer ${safeName}. Your reply goes to ${safeEmail}.`
    );

    const text = [
      subject,
      "",
      message,
      "",
      `From: ${name}`,
      `Email: ${email}`,
      `Received: ${received}`,
      "",
      `Reply to this email to answer ${name}.`,
    ].join("\n");

    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [recipientEmail],
      replyTo: email,
      subject: `[Portfolio Contact] ${subject.replace(/[\r\n]+/g, " ")}`,
      html,
      text,
    });

    if (error) {
      console.error("Resend API error:", error);
      return reject("Failed to send your message. Please try again later.", 500);
    }

    return NextResponse.json({ success: true, data });
  } catch (err: unknown) {
    console.error("Contact API route error:", err);
    return reject("Something went wrong. Please try again later.", 500);
  }
}
