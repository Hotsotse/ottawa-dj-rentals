"use client";
import { useState } from "react";
const EVENTS = ["Wedding", "Corporate event", "Birthday party", "Private party", "School dance", "Graduation", "Holiday party", "Anniversary", "Engagement party", "Other"];
type FProps = { n: string; l: string; t?: string; req?: boolean; errs: Record<string, string>; auto?: string };
// Defined OUTSIDE the form component so inputs keep what the visitor typed when errors appear.
const F = ({ n, l, t = "text", req = false, errs, auto }: FProps) => (
  <label className="block text-sm">{l}{req && " *"}<input name={n} type={t} required={req} autoComplete={auto} aria-invalid={!!errs[n]} aria-describedby={errs[n] ? `${n}-err` : undefined} className="field mt-1" />{errs[n] && <span id={`${n}-err`} className="text-red-400">{errs[n]}</span>}</label>);
export default function QuoteForm() {
  const [st, setSt] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [errs, setErrs] = useState<Record<string, string>>({});
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (st === "busy" || st === "ok") return;
    setSt("busy"); setErrs({});
    const body: Record<string, string> = {}; new FormData(e.currentTarget).forEach((v, k) => { body[k] = String(v); });
    try {
      const r = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json();
      if (r.ok) setSt("ok"); else { setErrs(j.errors || {}); setSt("err"); }
    } catch { setSt("err"); }
  }
  if (st === "ok") return <div role="status" className="card"><h3 className="h2">Request received</h3><p className="mt-3 text-white/70">Thanks. We will review your event details and reply by email or phone to confirm availability and send your quote.</p></div>;
  return (
    <form onSubmit={submit} noValidate className="grid gap-4 md:grid-cols-2">
      <F errs={errs} n="name" l="Full name" auto="name" req /><F errs={errs} n="email" l="Email address" t="email" auto="email" req /><F errs={errs} n="phone" l="Phone number" t="tel" auto="tel" req />
      <label className="block text-sm">Event type *<select name="eventType" required className="field mt-1">{EVENTS.map(x => <option key={x}>{x}</option>)}</select></label>
      <F errs={errs} n="date" l="Event date" t="date" req /><F errs={errs} n="guests" l="Estimated guests" t="number" />
      <F errs={errs} n="start" l="Start time" t="time" /><F errs={errs} n="end" l="End time" t="time" />
      <div className="md:col-span-2"><F errs={errs} n="venue" l="Venue or location" req /></div>
      <label className="block text-sm">Preferred DJ<select name="dj" className="field mt-1"><option>DJ Warner</option><option>No preference, recommend one</option></select></label>
      <label className="block text-sm">Estimated budget (optional)<input name="budget" className="field mt-1" /></label>
      <fieldset className="md:col-span-2 text-sm"><legend>Additional services</legend><div className="mt-1 flex flex-wrap gap-4">{["Lighting", "MC services", "Ceremony sound", "Microphones"].map(s => <label key={s}><input type="checkbox" name={`svc_${s}`} value="yes" /> {s}</label>)}</div></fieldset>
      <label className="block text-sm md:col-span-2">Event details<textarea name="details" rows={4} className="field mt-1" /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <label className="text-sm md:col-span-2"><input type="checkbox" name="consent" required /> I agree to be contacted about my inquiry. *{errs.consent && <span className="block text-red-400">{errs.consent}</span>}</label>
      {st === "err" && !Object.keys(errs).length && <p role="alert" className="text-red-400 md:col-span-2">Something went wrong. Please try again.</p>}
      <button disabled={st === "busy"} className="btn-p md:col-span-2 disabled:opacity-50">{st === "busy" ? "Sending..." : "Check availability and get a quote"}</button>
    </form>
  );
}
