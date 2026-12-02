import { NextResponse } from "next/server";
const hits = new Map<string, number[]>();
const esc = (s: unknown) => String(s ?? "").replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]!));
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "x"; const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 600000);
  if (recent.length >= 5) return NextResponse.json({ errors: { form: "Too many requests." } }, { status: 429 });
  hits.set(ip, [...recent, now]);
  const b = await req.json().catch(() => ({}));
  if (b.website) return NextResponse.json({ ok: true }); // honeypot
  const errors: Record<string, string> = {};
  if (!b.name || String(b.name).length < 2) errors.name = "Enter your full name.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email || "")) errors.email = "Enter a valid email address.";
  if (String(b.phone || "").replace(/\D/g, "").length < 10) errors.phone = "Enter a phone number with area code.";
  if (!b.date || new Date(b.date) < new Date(new Date().toDateString())) errors.date = "Choose a future event date.";
  if (!b.venue) errors.venue = "Tell us where the event is.";
  if (!b.consent) errors.consent = "Consent is required so we can reply.";
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 400 });
  const rows = Object.entries(b).filter(([k]) => k !== "website").map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join("");
  const key = process.env.RESEND_API_KEY, to = process.env.QUOTE_TO_EMAIL, from = process.env.QUOTE_FROM_EMAIL || "onboarding@resend.dev";
  if (!key || !to) { console.log("[quote] email not configured; inquiry:", b); return NextResponse.json({ ok: true, delivered: false }); }
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, reply_to: b.email, subject: `New DJ quote request: ${String(b.eventType ?? "").replace(/[\r\n]+/g, " ").slice(0, 80)} on ${String(b.date ?? "").replace(/[\r\n]+/g, " ").slice(0, 20)}`, html: `<table>${rows}</table>` }) });
  if (!r.ok) return NextResponse.json({ errors: {} }, { status: 502 });
  return NextResponse.json({ ok: true, delivered: true });
}
