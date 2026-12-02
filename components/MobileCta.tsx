"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
// Sticky "get a quote" bar shown on phones only (the header button is hidden on small screens).
// Hidden on the contact page, where the form itself is the call to action.
export default function MobileCta({ phone }: { phone?: string }) {
  const pathname = usePathname();
  if (pathname === "/contact") return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-ink/95 p-3 backdrop-blur sm:hidden" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
      {phone && <a href={`tel:${phone}`} className="btn-s !px-4 !py-2.5 text-sm">Call</a>}
      <Link href="/contact" className="btn-p flex-1 !py-2.5 text-sm">Get a free DJ quote</Link>
    </div>
  );
}
