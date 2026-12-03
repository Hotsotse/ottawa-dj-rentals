import Link from "next/link";
import { notFound } from "next/navigation";
import { DJS, EVENTS, SITE } from "@/lib/site";
import { Crumbs, Ph, Cta, Faq, Json } from "@/components/ui";
// Next.js 16: route params arrive as a Promise, so they must be awaited.
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => DJS.map(d => ({ slug: d.slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: { absolute: "DJ Warner | Ottawa Event DJ" }, description: "Book DJ Warner, a professional event DJ for hire in Ottawa. Weddings, corporate events and private parties. Request a free quote.", alternates: { canonical: `/djs/${slug}` } };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const d = DJS.find(x => x.slug === slug); if (!d) notFound();
  const faqs: [string, string][] = [[`How do I book ${d.name}?`, "Submit the quote form with your date and venue. We confirm availability by email or phone."], [`What events does ${d.name} play?`, "Weddings, corporate events, birthdays and private parties across Ottawa and the National Capital Region."]];
  return (<><Crumbs items={[["DJs", "/djs"], [d.name, `/djs/${d.slug}`]]} /><Json d={{ "@context": "https://schema.org", "@type": "Person", name: d.name, jobTitle: "DJ", url: `${SITE.url}/djs/${d.slug}`, worksFor: { "@type": "Organization", name: SITE.name } }} />
    <section className="sec"><div className="wrap grid gap-10 md:grid-cols-2">{d.photo ? <img src={d.photo} alt={`${d.name} performing at a live event`} className="h-[28rem] w-full rounded-2xl object-cover object-[75%_35%]" /> : <Ph label={`${d.name} hero photo placeholder`} className="h-[28rem]" />}
      <div><h1 className="h1">{d.name}, Ottawa event DJ</h1><p className="mt-5 text-white/75">{d.bio}</p><p className="mt-3 text-white/60">Genres: {d.genres}</p><p className="text-white/60">Specialties: {d.specialties}</p><p className="text-white/60">Style: {d.style}</p>
        <Link href="/contact" className="btn-p mt-8">Check availability</Link></div></div></section>
    <section className="sec bg-coal"><div className="wrap"><h2 className="h2">Events {d.name} plays</h2><div className="mt-6 flex flex-wrap gap-3">{EVENTS.map(e => <Link key={e.slug} href={`/events/${e.slug}`} className="btn-s">{e.name}</Link>)}</div></div></section>
    <section className="sec"><div className="wrap"><h2 className="h2">{d.name} FAQ</h2><div className="mt-6"><Faq items={faqs} /></div></div></section><Cta /></>);
}
