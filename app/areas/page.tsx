import Link from "next/link";
import { AREAS } from "@/lib/site";
import { Crumbs, Cta } from "@/components/ui";
export const metadata = { title: { absolute: "Ottawa DJ Service Areas | Locations We Serve" }, description: "We provide DJ services across Ottawa, Kanata, Nepean, Orleans, Barrhaven, Gloucester, Stittsville, Manotick, Gatineau, Aylmer, Chelsea, Carleton Place and Kemptville.", alternates: { canonical: "/areas" } };
export default function Page() {
  return (<><Crumbs items={[["Service Areas", "/areas"]]} /><section className="sec"><div className="wrap"><h1 className="h1">DJ service areas</h1><p className="mt-4 max-w-xl text-white/70">Professional DJ services throughout Ottawa and the National Capital Region.</p>
    <div className="mt-8 overflow-hidden rounded-2xl border border-line"><iframe src="https://www.google.com/maps/d/embed?mid=1vQOgdOc75FxDb8cCUdBKOOS3O8CLNc4" title="Map of Ottawa DJ Rentals service areas" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[420px] w-full md:h-[540px]" /></div>
    <div className="mt-10 grid gap-5 md:grid-cols-2">{AREAS.map(a => <Link key={a.slug} href={`/areas/${a.slug}`} className="card block"><h2 className="text-xl font-semibold">{a.name}</h2></Link>)}</div>
    <p className="mt-10 text-white/70">Looking for a nearby community not listed? <Link href="/contact" className="underline">Ask about your location</Link>.</p></div></section><Cta /></>);
}
