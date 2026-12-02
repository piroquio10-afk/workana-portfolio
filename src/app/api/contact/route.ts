import { NextResponse } from "next/server";
import { validateContact, type ContactPayload } from "@/lib/contact";

/**
 * Contact form delivery. Configure one channel via environment variables (see .env.example):
 *   RESEND_API_KEY + CONTACT_TO_EMAIL   → email via Resend
 *   CONTACT_WEBHOOK_URL                 → JSON POST to any webhook
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

export async function POST(request: Request) {
  let body: Partial<ContactPayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bots fill the hidden field — pretend success.
  if (body.company) return NextResponse.json({ ok: true });

  const errors = validateContact(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages in a short time. Please try again later." }, { status: 429 });
  }

  const data = {
    name: body.name!.trim(),
    email: body.email!.trim(),
    inquiry: body.inquiry!.trim(),
    message: body.message!.trim(),
  };

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const webhook = process.env.CONTACT_WEBHOOK_URL;

  if (!(resendKey && to) && !webhook) {
    return NextResponse.json(
      { error: "Message delivery isn’t set up yet, so this message couldn’t be sent. Please try again later." },
      { status: 503 },
    );
  }

  try {
    if (resendKey && to) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [to],
          reply_to: data.email,
          subject: `Portfolio — ${data.inquiry}`,
          text: `From: ${data.name} <${data.email}>\nInquiry: ${data.inquiry}\n\n${data.message}`,
          html: `<p><strong>From:</strong> ${escapeHtml(data.name)} &lt;${escapeHtml(data.email)}&gt;</p><p><strong>Inquiry:</strong> ${escapeHtml(data.inquiry)}</p><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`,
        }),
      });
      if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    } else if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          text: `New portfolio message from ${data.name} <${data.email}> — ${data.inquiry}\n\n${data.message}`,
          receivedAt: new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    }
  } catch (err) {
    console.error("[contact] delivery failed:", err);
    return NextResponse.json({ error: "Your message couldn’t be delivered right now. Please try again in a moment." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
