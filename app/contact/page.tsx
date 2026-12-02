import { SITE } from "@/lib/site";
import { Crumbs } from "@/components/ui";
import QuoteForm from "@/components/QuoteForm";
export const metadata = { title: { absolute: "Book a DJ in Ottawa | Request a Quote" }, description: "Request a free DJ quote in Ottawa. Tell us your event date, venue and music needs and we will check availability and reply.", alternates: { canonical: "/contact" } };
export default function Page() {
  return (<><Crumbs items={[["Contact", "/contact"]]} /><section className="sec"><div className="wrap max-w-3xl"><h1 className="h1">Book a DJ in Ottawa</h1><p className="mt-4 text-white/70">Tell us about your event. We will check availability and reply with a personalized quote.</p>
    {(SITE.phone || SITE.email) && <p className="mt-3">{SITE.phone && <a className="underline" href={`tel:${SITE.phone}`}>{SITE.phone}</a>} {SITE.email && <a className="ml-4 underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>}</p>}
    <div className="mt-8"><QuoteForm /></div></div></section></>);
}
