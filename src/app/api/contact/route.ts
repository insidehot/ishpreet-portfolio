import { NextResponse } from "next/server";

export const runtime = "nodejs";

interface Payload { name?: string; email?: string; message?: string; company?: string }
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Payload;
  try { body = (await req.json()) as Payload; }
  catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }

  // `company` is a hidden honeypot field; bots fill it in.
  if (body.company) return NextResponse.json({ ok: true });

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  if (name.length < 2 || !emailRe.test(email) || message.length < 10 || message.length > 3000) {
    return NextResponse.json({ ok: false, error: "Please enter your name, a valid email and a message of at least 10 characters." }, { status: 422 });
  }

  // Delivery: set CONTACT_WEBHOOK_URL (Slack/Discord/Zapier/Make...) to receive messages.
  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (hook) {
    try {
      const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: `New portfolio message from ${name} <${email}>:\n${message}` }) });
      if (!r.ok) throw new Error(String(r.status));
    } catch {
      return NextResponse.json({ ok: false, error: "Message could not be delivered. Please email directly." }, { status: 502 });
    }
  } else {
    console.log("[contact]", { name, email, message });
  }
  return NextResponse.json({ ok: true });
}
