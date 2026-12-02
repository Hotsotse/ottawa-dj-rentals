import Link from "next/link";
import { SITE, FAQS } from "@/lib/site";
export const Json = ({ d }: { d: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />;
export const Crumbs = ({ items }: { items: [string, string][] }) => (
  <>
    <nav aria-label="Breadcrumb" className="wrap pt-6 text-sm text-white/60"><ol className="flex flex-wrap gap-2">
      <li><Link href="/">Home</Link></li>{items.map(([n, h]) => <li key={h}>/ <Link href={h}>{n}</Link></li>)}</ol></nav>
    <Json d={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", "/"], ...items].map(([n, h], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE.url + h })) }} />
  </>
);
export const Ph = ({ label, className = "h-72" }: { label: string; className?: string }) => <div role="img" aria-label={label} className={`ph rounded-2xl ${className}`}>Photo placeholder: {label}</div>;
export const Cta = ({ h = "Let's make your event unforgettable.", p = "Find the perfect DJ for your event in Ottawa. Tell us what you're planning and we'll help you find the right entertainment." }) => (
  <section className="sec bg-coal"><div className="wrap text-center"><h2 className="h2">{h}</h2><p className="mx-auto mt-4 max-w-xl text-white/70">{p}</p><Link href="/contact" className="btn-p mt-8">Get your free quote</Link></div></section>
);
export const Faq = ({ items = FAQS, schema = true }: { items?: [string, string][]; schema?: boolean }) => (
  <div className="divide-y divide-line">{items.map(([q, a]) => <details key={q} className="group py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 max-w-2xl text-white/70">{a}</p></details>)}
    {schema && <Json d={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />}</div>
);
