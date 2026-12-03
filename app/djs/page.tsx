import Link from "next/link";
import { DJS } from "@/lib/site";
import { Crumbs, Ph, Cta } from "@/components/ui";
export const metadata = { title: { absolute: "Ottawa DJs for Hire | Meet the Roster" }, description: "Browse our Ottawa DJs for hire. Meet DJ Warner and request a quote for your wedding, corporate event or private party.", alternates: { canonical: "/djs" } };
export default function Page() {
  return (<><Crumbs items={[["DJs", "/djs"]]} /><section className="sec"><div className="wrap"><h1 className="h1">Ottawa DJs for hire</h1><p className="mt-4 max-w-xl text-white/70">Browse our roster, pick your DJ, or let us recommend the right fit for your event.</p>
    <div className="mt-10 grid gap-6 md:grid-cols-3">{DJS.map(d => <Link key={d.slug} href={`/djs/${d.slug}`} className="card block">{d.photo ? <img src={d.photo} alt={`${d.name} performing at a live event`} loading="lazy" className="h-56 w-full rounded-2xl object-cover object-[75%_35%]" /> : <Ph label={`${d.name} photo placeholder`} className="h-56" />}<h2 className="mt-4 text-xl font-semibold">{d.name}</h2><p className="text-white/60">{d.role}</p></Link>)}</div></div></section><Cta /></>);
}
