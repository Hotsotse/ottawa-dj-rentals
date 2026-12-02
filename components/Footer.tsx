import Link from "next/link";
import { SITE, EVENTS, AREAS } from "@/lib/site";
export default function Footer() {
  return (
    <footer className="border-t border-line py-12 text-sm text-white/70 max-sm:pb-28"><div className="wrap grid gap-8 md:grid-cols-4">
      <div><p className="font-display text-lg uppercase text-white">{SITE.name}</p><p className="mt-2">{SITE.tagline}.</p>
        {SITE.phone && <p><a href={`tel:${SITE.phone}`}>{SITE.phone}</a></p>}{SITE.email && <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}</div>
      <div><p className="font-semibold text-white">Events</p><ul className="mt-2 space-y-1"><li><Link href="/events">All events</Link></li>{EVENTS.map(e => <li key={e.slug}><Link href={`/events/${e.slug}`}>{e.name}</Link></li>)}</ul></div>
      <div><p className="font-semibold text-white">Areas</p><ul className="mt-2 space-y-1">{AREAS.map(a => <li key={a.slug}><Link href={`/areas/${a.slug}`}>DJ {a.name}</Link></li>)}<li><Link href="/areas">All service areas</Link></li></ul></div>
      <div><p className="font-semibold text-white">Company</p><ul className="mt-2 space-y-1"><li><Link href="/djs">DJs for hire</Link></li><li><Link href="/services">Packages</Link></li><li><Link href="/pricing">Pricing</Link></li><li><Link href="/faq">FAQ</Link></li><li><Link href="/about">About</Link></li><li><Link href="/contact">Get a quote</Link></li></ul></div>
    </div><p className="wrap mt-8">© {new Date().getFullYear()} {SITE.name}</p></footer>
  );
}
