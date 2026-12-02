import Link from "next/link";
import { PACKAGES } from "@/lib/site";
import { Crumbs, Cta } from "@/components/ui";
export const metadata = { title: { absolute: "DJ Services & Packages in Ottawa" }, description: "Compare DJ rental packages in Ottawa: essential, premium and complete event entertainment. Request a personalized quote for your event.", alternates: { canonical: "/services" } };
export default function Page() {
  return (<><Crumbs items={[["Services", "/services"]]} /><section className="sec"><div className="wrap"><h1 className="h1">DJ services and packages</h1><p className="mt-4 max-w-xl text-white/70">Every event is different, so we quote each one individually. Package details below are placeholders until pricing is confirmed.</p>
    <div className="mt-10 grid gap-6 md:grid-cols-3">{PACKAGES.map(p => <div key={p.n} className="card"><h2 className="text-xl font-semibold">{p.n}</h2><ul className="mt-4 space-y-2 text-white/75">{p.items.map(i => <li key={i}>{i}</li>)}</ul><p className="mt-4 text-sm text-ice">Price: request a quote</p></div>)}</div>
    <Link href="/contact" className="btn-p mt-10">Request a custom quote</Link><p className="mt-5 text-sm text-white/60">See <Link href="/pricing" className="underline">pricing information</Link> for details about what shapes your quote.</p></div></section><Cta /></>);
}
