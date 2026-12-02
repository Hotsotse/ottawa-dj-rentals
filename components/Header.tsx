import Link from "next/link";
import { SITE } from "@/lib/site";
import MobileNav from "@/components/MobileNav";
const NAV: [string, string][] = [["DJs", "/djs"], ["Events", "/events"], ["Services", "/services"], ["Pricing", "/pricing"], ["Areas", "/areas"], ["About", "/about"], ["Contact", "/contact"]];
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-xl uppercase tracking-wide">{SITE.name}</Link>
        <nav aria-label="Main" className="hidden gap-5 text-sm lg:flex">{NAV.map(([n, h]) => <Link key={h} href={h} className="hover:text-ice">{n}</Link>)}</nav>
        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn-p mobile-book !px-4 !py-2 text-sm">Book a DJ</Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
