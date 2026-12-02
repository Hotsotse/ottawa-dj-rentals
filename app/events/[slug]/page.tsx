import Link from "next/link";
import { notFound } from "next/navigation";
import { EVENTS, DJS, SITE } from "@/lib/site";
import { Crumbs, Ph, Cta, Faq, Json } from "@/components/ui";
// Next.js 16: route params arrive as a Promise, so they must be awaited.
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => EVENTS.map(e => ({ slug: e.slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const e = EVENTS.find(x => x.slug === slug);
  return { title: { absolute: e?.title || "Ottawa DJ Services" }, description: e?.desc, alternates: { canonical: `/events/${slug}` }, openGraph: { title: e?.title, description: e?.desc } };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const e = EVENTS.find(x => x.slug === slug); if (!e) notFound();
  return (<><Crumbs items={[["Events", "/events"], [e.name, `/events/${e.slug}`]]} />
    <Json d={{ "@context": "https://schema.org", "@type": "Service", name: e.h1, serviceType: e.name + " DJ", provider: { "@type": "Organization", name: SITE.name, url: SITE.url }, areaServed: "Ottawa, Ontario", description: e.desc }} />
    <section className="sec"><div className="wrap grid gap-10 md:grid-cols-2"><div><h1 className="h1">{e.h1}</h1>{e.intro.map(p => <p key={p} className="mt-4 text-white/75">{p}</p>)}<Link href="/contact" className="btn-p mt-8">Get a free quote</Link></div><Ph label={`${e.name} DJ photo placeholder`} className="h-96" /></div></section>
    <section className="sec bg-coal"><div className="wrap grid gap-5 md:grid-cols-2">{e.sections.map(s => <div key={s.h} className="card"><h2 className="text-xl font-semibold">{s.h}</h2><p className="mt-2 text-white/70">{s.p}</p></div>)}</div></section>
    <section className="sec"><div className="wrap"><h2 className="h2">Book {DJS[0].name} or another DJ</h2><p className="mt-4 text-white/70">Pick <Link className="underline" href="/djs/dj-warner">DJ Warner</Link> or tell us your event and we will recommend the best fit from our <Link className="underline" href="/djs">DJ roster</Link>. See our <Link className="underline" href="/services">packages</Link>.</p>
      <h2 className="h2 mt-14">Questions about {e.name.toLowerCase()}</h2><div className="mt-6"><Faq items={e.faqs} /></div>
      <p className="mt-10 text-white/60">Related: {e.related.map(r => <Link key={r} className="mr-4 underline" href={`/events/${r}`}>{EVENTS.find(x => x.slug === r)?.name}</Link>)}</p></div></section><Cta /></>);
}
