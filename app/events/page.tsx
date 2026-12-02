import Link from "next/link";
import { EVENTS } from "@/lib/site";
import { Crumbs, Cta } from "@/components/ui";

export const metadata = {
  title: { absolute: "DJ Services for Every Event in Ottawa" },
  description: "Explore DJ services in Ottawa for weddings, corporate events, birthdays, school dances, holiday parties and private celebrations.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return (
    <>
      <Crumbs items={[["Events", "/events"]]} />
      <section className="sec">
        <div className="wrap">
          <h1 className="h1">Events we DJ</h1>
          <p className="mt-4 max-w-2xl text-white/70">From a wedding reception to a company party, find the right DJ service for your occasion.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {EVENTS.map((event) => (
              <Link key={event.slug} href={`/events/${event.slug}`} className="card event-card block">
                <h2 className="text-xl font-semibold">{event.name}</h2>
                <p className="mt-2 text-white/70">{event.blurb}</p>
                <span className="mt-5 inline-block text-sm text-ice">Explore service <span aria-hidden="true">&rarr;</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
