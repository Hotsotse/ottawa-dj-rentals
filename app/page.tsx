import Link from "next/link";
import { EVENTS, DJS, AREAS, FAQS, SITE } from "@/lib/site";
import { Ph, Cta, Faq } from "@/components/ui";
import EventGallery from "@/components/EventGallery";
const WHY = [["Crowd reading", "A DJ watches the floor and adjusts in real time. A playlist can't."], ["Professional mixing", "Smooth transitions keep the energy up between songs."], ["Custom music plans", "Must-plays, do-not-plays and moments planned in advance."], ["MC services", "Clear announcements and introductions, where available."], ["Sound and lighting", "Equipment sized to your venue and guest count."], ["Reliable coordination", "One point of contact, clear timelines, no surprises."]];
const STEPS = ["Tell us about your event", "Choose your DJ or let us recommend one", "Receive a personalized quote", "Confirm your booking", "Enjoy your event"];
export default function Home() {
  const w = DJS[0];
  return (<>
    <section className="hero-section relative overflow-hidden"><div className="wrap grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
      <div><h1 className="h1"><span className="mb-4 block font-sans text-sm font-semibold normal-case tracking-[.2em] text-ice md:text-base">DJ FOR HIRE IN OTTAWA</span>The right DJ.<br />The perfect atmosphere.</h1>
        <p className="mt-6 max-w-lg text-lg text-white/75">Looking to rent a DJ in Ottawa? We connect you with professional DJs for weddings, corporate events, birthdays, private parties, and everything in between.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/contact" className="btn-p">Book a DJ</Link><Link href="/djs" className="btn-s">Meet our DJs</Link></div></div>
      <div className="hero-photo relative min-h-72 overflow-hidden rounded-2xl border border-white/10 md:min-h-[26rem]">
        <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=85" alt="A crowd enjoying a live event" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-7">
          <div><p className="text-xs font-semibold uppercase tracking-[.2em] text-ice">Ottawa & Gatineau</p><p className="mt-2 font-display text-2xl uppercase md:text-3xl">Bring your people together</p></div>
          <Link href="/events" className="btn-s shrink-0 bg-ink/60">Explore events</Link>
        </div>
      </div>
    </div></section>
    <section className="border-y border-line py-8"><ul className="wrap grid gap-4 text-sm text-white/80 md:grid-cols-5">{["Professional DJ services", "Music tailored to your event", "Flexible booking options", "Professional sound and lighting", "Personalized event planning"].map(t => <li key={t}>{t}</li>)}</ul></section>
    <section className="sec"><div className="wrap grid items-center gap-10 md:grid-cols-2"><Ph label="DJ Warner portrait placeholder" className="h-96" />
      <div><h2 className="h2">Meet {w.name}</h2><p className="mt-4 text-white/75">{w.bio}</p><p className="mt-3 text-sm text-white/60">Genres: {w.genres}. Specialties: {w.specialties}.</p>
        <div className="mt-6 flex gap-3"><Link href="/contact" className="btn-p">Check availability</Link><Link href={`/djs/${w.slug}`} className="btn-s">View profile</Link></div></div></div></section>
    <section className="sec bg-coal"><div className="wrap"><h2 className="h2">DJ for hire in Ottawa, for every event</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-3">{EVENTS.map(e => <Link key={e.slug} href={`/events/${e.slug}`} className="card block"><h3 className="text-xl font-semibold">{e.name}</h3><p className="mt-2 text-white/70">{e.blurb}</p></Link>)}</div>
      <p className="mt-6 text-white/60">We also play graduations, anniversaries, engagement parties and nightlife events through our <Link className="underline" href="/events/private-event-dj-ottawa">private event DJ</Link> service.</p></div></section>
    <section className="sec"><div className="wrap"><h2 className="h2">Why hire a professional DJ?</h2><div className="mt-10 grid gap-5 md:grid-cols-3">{WHY.map(([h, p]) => <div key={h} className="card"><h3 className="font-semibold">{h}</h3><p className="mt-2 text-white/70">{p}</p></div>)}</div></div></section>
    <section className="sec bg-coal"><div className="wrap"><h2 className="h2">How it works</h2><ol className="mt-10 grid gap-4 md:grid-cols-5">{STEPS.map((s, i) => <li key={s} className="card"><span className="text-ice">{i + 1}</span><p className="mt-2 font-semibold">{s}</p></li>)}</ol></div></section>
    <section className="sec"><div className="wrap"><h2 className="h2">Event gallery</h2><p className="mt-3 text-white/65">Sample event imagery for now; we'll replace it with original event photos as they become available. Select a photo to view it full size.</p><EventGallery /></div></section>
    <section className="sec bg-coal"><div className="wrap"><h2 className="h2">Google reviews</h2>
      {SITE.googleReviewsEmbedUrl && /^https:\/\/www\.google\.(com|ca)\/maps\/embed\?/.test(SITE.googleReviewsEmbedUrl) ? <iframe title="Google reviews for Ottawa DJ Rentals" src={SITE.googleReviewsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-8 h-[25rem] w-full rounded-2xl border border-line" /> :
        <div className="card mt-8"><p className="text-white/75">We only publish verified client feedback. The Google reviews panel will appear here once the business profile embed is configured.</p>
          {SITE.googleReviewsUrl && <a className="btn-s mt-5" href={SITE.googleReviewsUrl} target="_blank" rel="noreferrer">Read our Google reviews</a>}
        </div>}
    </div></section>
    <section className="sec"><div className="wrap"><h2 className="h2">Serving Ottawa and the National Capital Region</h2><p className="mt-4 max-w-2xl text-white/70">Professional DJ services throughout Ottawa and surrounding communities.</p>
      <div className="mt-6 flex flex-wrap gap-3">{AREAS.map(a => <Link key={a.slug} href={`/areas/${a.slug}`} className="btn-s">DJ {a.name}</Link>)}<Link href="/areas" className="btn-s">All areas</Link></div></div></section>
    <section className="sec bg-coal"><div className="wrap"><h2 className="h2">Frequently asked questions</h2><div className="mt-6"><Faq items={FAQS.slice(0, 6)} schema={false} /></div><Link href="/faq" className="mt-6 inline-block underline">See all questions</Link></div></section>
    <Cta />
  </>);
}
