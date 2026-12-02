import { SITE, EVENTS, AREAS, DJS } from "@/lib/site";
export default function sitemap() {
  const p = ["", "/djs", "/events", "/services", "/pricing", "/areas", "/about", "/contact", "/faq", ...EVENTS.map(e => `/events/${e.slug}`), ...AREAS.map(a => `/areas/${a.slug}`), ...DJS.map(d => `/djs/${d.slug}`)];
  return p.map(u => ({ url: SITE.url + u, lastModified: new Date() }));
}
