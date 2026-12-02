import Link from "next/link";
import { AREAS } from "@/lib/site";
import { Crumbs, Cta } from "@/components/ui";
export const metadata = { title: { absolute: "Ottawa DJ Service Areas | Locations We Serve" }, description: "We provide DJ services across Ottawa, Kanata, Nepean, Orleans, Barrhaven, Gloucester, Stittsville, Manotick, Gatineau, Aylmer, Chelsea, Carleton Place and Kemptville.", alternates: { canonical: "/areas" } };
export default function Page() {
  return (<><Crumbs items={[["Service Areas", "/areas"]]} /><section className="sec"><div className="wrap"><h1 className="h1">DJ service areas</h1><p className="mt-4 max-w-xl text-white/70">Professional DJ services throughout Ottawa and the National Capital Region.</p>
    <div className="mt-10 grid gap-5 md:grid-cols-2">{AREAS.map(a => <Link key={a.slug} href={`/areas/${a.slug}`} className="card block"><h2 className="text-xl font-semibold">DJ in {a.name}</h2><p className="mt-2 text-white/70">{a.p}</p></Link>)}</div>
    <p className="mt-10 text-white/70">Looking for a nearby community not listed? <Link href="/contact" className="underline">Ask about your location</Link>.</p></div></section><Cta /></>);
}
