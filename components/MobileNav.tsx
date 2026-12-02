"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links: [string, string][] = [
  ["Home", "/"],
  ["DJs", "/djs"],
  ["Events", "/events"],
  ["Services", "/services"],
  ["Pricing", "/pricing"],
  ["Areas", "/areas"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span>{open ? "Close" : "Menu"}</span>
        <span className={`menu-icon ${open ? "is-open" : ""}`} aria-hidden="true"><i /><i /></span>
      </button>
      {open && (
        <nav id="mobile-navigation" aria-label="Mobile" className="mobile-panel">
          {links.map(([name, href], index) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              style={{ animationDelay: `${index * 35}ms` }}
              className="mobile-link"
              onClick={() => setOpen(false)}
            >
              {name}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
