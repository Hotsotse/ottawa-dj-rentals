import Link from "next/link";
import { PACKAGES } from "@/lib/site";
import { Crumbs, Cta, Faq } from "@/components/ui";

export const metadata = {
  title: { absolute: "DJ Rental Pricing in Ottawa | Packages & Quotes" },
  description: "See what affects DJ hire pricing in Ottawa and compare service levels. Every event receives a tailored quote based on its needs.",
  alternates: { canonical: "/pricing" },
};

const PRICE_FAQS: [string, string][] = [
  ["Why don't you list a fixed price?", "The right quote depends on event length, venue, date, guest count and the equipment or services you need. We confirm the total before you book."],
  ["What should I include when requesting a quote?", "Share your event date, venue or neighbourhood, approximate guest count, schedule and any sound, lighting or MC requirements."],
];

export default function PricingPage() {
  return (
    <>
      <Crumbs items={[["Pricing", "/pricing"]]} />
      <section className="sec">
        <div className="wrap">
          <h1 className="h1">DJ pricing, made clear</h1>
          <p className="mt-4 max-w-2xl text-white/70">We don't publish made-up starting prices. Your quote is based on the details of your event, and we'll confirm the complete price before you decide.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PACKAGES.map((pack) => (
              <article key={pack.n} className="card">
                <h2 className="text-xl font-semibold">{pack.n}</h2>
                <ul className="mt-4 space-y-2 text-white/75">{pack.items.map((item) => <li key={item}>{item}</li>)}</ul>
                <p className="mt-5 border-t border-line pt-4 text-sm text-ice">Priced to your event</p>
              </article>
            ))}
          </div>
          <h2 className="h2 mt-14">What shapes your quote?</h2>
          <ul className="mt-6 grid gap-3 text-white/75 sm:grid-cols-2">
            {["Event date and booking length", "Venue location and access", "Guest count and room size", "Sound, lighting and microphone needs", "MC services and run-of-show coordination", "Travel for venues outside Ottawa"].map((item) => <li key={item} className="card !p-4">{item}</li>)}
          </ul>
          <Link href="/contact" className="btn-p mt-8">Get a personalized quote</Link>
          <p className="mt-5 text-sm text-white/60">Want a package overview? See <Link href="/services" className="underline">DJ services</Link>.</p>
          <div className="mt-16">
            <h2 className="h2">Pricing questions</h2>
            <div className="mt-5"><Faq items={PRICE_FAQS} schema={false} /></div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
