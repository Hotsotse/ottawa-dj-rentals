import { SITE } from "@/lib/site";
import { Crumbs, Cta } from "@/components/ui";
export const metadata = { title: { absolute: "About Ottawa DJ Rentals" }, description: "Learn about our Ottawa DJ booking company and how we match professional DJs to weddings, corporate events and private parties.", alternates: { canonical: "/about" } };
export default function Page() {
  return (<><Crumbs items={[["About", "/about"]]} /><section className="sec"><div className="wrap max-w-3xl"><h1 className="h1">About {SITE.name}</h1>
    <p className="mt-5 text-white/75">We help Ottawa-area hosts and event planners find the right DJ. Instead of searching one DJ at a time, you tell us about your event and we match it with a professional who fits your crowd, venue and style.</p>
    <p className="mt-4 text-white/75">Our approach is simple: clear communication, careful music planning and dependable equipment. [Add the company story, founding details and credentials here once confirmed.]</p></div></section><Cta /></>);
}
