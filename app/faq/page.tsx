import { FAQS } from "@/lib/site";
import { Crumbs, Faq, Cta } from "@/components/ui";
export const metadata = { title: { absolute: "Ottawa DJ Hire FAQ | Pricing & Booking" }, description: "Answers to common questions about hiring a DJ in Ottawa: pricing, booking, song requests, equipment, lighting and service areas.", alternates: { canonical: "/faq" } };
export default function Page() {
  return (<><Crumbs items={[["FAQ", "/faq"]]} /><section className="sec"><div className="wrap max-w-3xl"><h1 className="h1">DJ hire FAQ</h1><div className="mt-8"><Faq items={FAQS} /></div></div></section><Cta /></>);
}
