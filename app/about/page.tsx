import Link from "next/link";
import { SITE, FOUNDER } from "@/lib/site";
import { Crumbs, Cta, Ph } from "@/components/ui";
export const metadata = { title: { absolute: "About Ottawa DJ Rentals" }, description: "Learn about our Ottawa DJ booking company, meet its creator Alex, and see how we match professional DJs to weddings, corporate events and private parties.", alternates: { canonical: "/about" } };
const VALUES = [["Clear communication", "One point of contact, clear timelines and no surprises, from your first message to the last song."], ["Careful music planning", "Must-plays, do-not-plays and key moments are planned in advance."], ["Dependable equipment", "Sound and lighting sized to your venue and guest count."], ["The right DJ for the room", "Choose your DJ or let us recommend one that fits your event."]];
export default function Page() {
  return (<><Crumbs items={[["About", "/about"]]} />
    <section className="sec"><div className="wrap max-w-3xl"><h1 className="h1">About {SITE.name}</h1>
      <p className="mt-5 text-lg text-white/75">We help Ottawa-area hosts and event planners find the right DJ. Instead of searching one DJ at a time, you tell us about your event and we match it with a professional who fits your crowd, venue and style.</p></div></section>
    <section className="sec bg-coal"><div className="wrap max-w-3xl"><h2 className="h2">Our story</h2>
      <p className="mt-5 text-white/75">Planning an event means making a lot of decisions, and choosing the music shouldn't be the stressful one. Our approach is simple: you share your date, venue and the kind of night you want, and we take care of matching you with the right DJ and planning the details.</p>
      <p className="mt-4 text-white/75">[Add the founding story here once confirmed: when and why Ottawa DJ Rentals started.]</p></div></section>
    <section className="sec"><div className="wrap grid items-center gap-10 md:grid-cols-2"><Ph label={`${FOUNDER.name} portrait placeholder`} className="h-96" />
      <div><p className="text-sm font-semibold uppercase tracking-[.2em] text-ice">{FOUNDER.role}</p><h2 className="h2 mt-3">Meet {FOUNDER.name}</h2>
        {FOUNDER.story.map(p => <p key={p} className="mt-4 text-white/75">{p}</p>)}
        <div className="mt-6 flex flex-wrap gap-3"><Link href="/contact" className="btn-p">Talk to us about your event</Link><Link href="/djs" className="btn-s">Meet our DJs</Link></div></div></div></section>
    <section className="sec bg-coal"><div className="wrap"><h2 className="h2">How we work</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-2">{VALUES.map(([h, p]) => <div key={h} className="card"><h3 className="font-semibold">{h}</h3><p className="mt-2 text-white/70">{p}</p></div>)}</div></div></section>
    <Cta /></>);
}
