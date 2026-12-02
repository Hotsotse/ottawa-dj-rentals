import Link from "next/link";
import { notFound } from "next/navigation";
import { AREAS, EVENTS, SITE } from "@/lib/site";
import { Crumbs, Cta, Json } from "@/components/ui";
// Next.js 16: route params arrive as a Promise, so they must be awaited.
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => AREAS.map(a => ({ slug: a.slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = AREAS.find(x => x.slug === slug);
  if (!a) return {};
  return { title: { absolute: `DJ for Hire in ${a.name} | Ottawa DJ Rentals` }, description: a.p, alternates: { canonical: `/areas/${slug}` } };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const a = AREAS.find(x => x.slug === slug); if (!a) notFound();
  const others = AREAS.filter(x => x.slug !== a.slug);
  return (<><Crumbs items={[["Service Areas", "/areas"], [a.name, `/areas/${a.slug}`]]} />
    <Json d={{ "@context": "https://schema.org", "@type": "Service", name: `DJ for hire in ${a.name}`, serviceType: "DJ services", provider: { "@type": "Organization", name: SITE.name, url: SITE.url }, areaServed: { "@type": "City", name: a.name }, description: a.p }} />
    <section className="sec"><div className="wrap max-w-3xl"><h1 className="h1">DJ for hire in {a.name}</h1><p className="mt-5 text-white/75">{a.p}</p>
    <p className="mt-4 text-white/75">Every event includes music planning, sound setup and clear communication before the day. Request a quote with your {a.name} venue and date.</p>
    <Link href="/contact" className="btn-p mt-8">Get a free quote</Link>
    <h2 className="h2 mt-12">Popular events</h2><div className="mt-5 flex flex-wrap gap-3">{EVENTS.map(e => <Link key={e.slug} href={`/events/${e.slug}`} className="btn-s">{e.name}</Link>)}</div>
    <h2 className="h2 mt-12">Also serving</h2><div className="mt-5 flex flex-wrap gap-3">{others.map(o => <Link key={o.slug} href={`/areas/${o.slug}`} className="btn-s">DJ {o.name}</Link>)}</div></div></section><Cta /></>);
}
