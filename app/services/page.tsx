import Link from "next/link";
import { PACKAGES } from "@/lib/site";
import { Crumbs, Cta, Faq } from "@/components/ui";
export const metadata = { title: { absolute: "DJ Services & Pricing in Ottawa | Packages & Quotes" }, description: "Compare DJ rental packages in Ottawa and see what shapes your price. Every event gets a personalized quote based on its needs.", alternates: { canonical: "/services" } };
const PRICE_FAQS: [string, string][] = [
  ["Why don't you list a fixed price?", "The right quote depends on event length, venue, date, guest count and the equipment or services you need. We confirm the total before you book."],
  ["What should I include when requesting a quote?", "Share your event date, venue or neighbourhood, approximate guest count, schedule and any sound, lighting or MC requirements."],
];
const QUOTE_FACTORS = ["Event date and booking length", "Venue location and access", "Guest count and room size", "Sound, lighting and microphone needs", "MC services and run-of-show coordination", "Travel for venues outside Ottawa"];
export default function Page() {
  return (<><Crumbs items={[["Services & Pricing", "/services"]]} /><section className="sec"><div className="wrap"><h1 className="h1">DJ services &amp; pricing</h1><p className="mt-4 max-w-2xl text-white/70">Every event is different, so we quote each one individually. We don't publish made-up starting prices. Your quote is based on the details of your event, and we'll confirm the complete price before you decide.</p>
    <h2 className="h2 mt-14">DJ packages</h2>
    <div className="mt-8 grid gap-6 md:grid-cols-3">{PACKAGES.map(p => <div key={p.n} className="card"><h3 className="text-xl font-semibold">{p.n}</h3><ul className="mt-4 space-y-2 text-white/75">{p.items.map(i => <li key={i}>{i}</li>)}</ul><p className="mt-5 border-t border-line pt-4 text-sm text-ice">Priced to your event</p></div>)}</div>
    <h2 className="h2 mt-14">What shapes your quote?</h2>
    <ul className="mt-6 grid gap-3 text-white/75 sm:grid-cols-2">{QUOTE_FACTORS.map(i => <li key={i} className="card !p-4">{i}</li>)}</ul>
    <Link href="/contact" className="btn-p mt-8">Get a personalized quote</Link>
    <div className="mt-16"><h2 className="h2">Pricing questions</h2><div className="mt-5"><Faq items={PRICE_FAQS} schema={false} /></div></div></div></section><Cta /></>);
}
