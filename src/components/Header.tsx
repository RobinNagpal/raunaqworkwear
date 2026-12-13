"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { phone, site, telHref } from "@/lib/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/products/", label: "Products" },
  { href: "/about/", label: "About Us" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/images/company/logo.webp" alt="" width={48} height={34} priority />
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-navy-900">{site.name.toUpperCase()}</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-safety-600">
              Industrial Workwear
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
                active(n.href) ? "text-safety-600" : "text-navy-800 hover:text-safety-600"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <a
            href={telHref()}
            className="ml-3 rounded-md bg-safety-500 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-safety-600"
          >
            Call {phone}
          </a>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-navy-900 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`block rounded-md px-3 py-2 font-semibold ${active(n.href) ? "text-safety-600" : "text-navy-800"}`}
            >
              {n.label}
            </Link>
          ))}
          {site.phones.map((p, i) => (
            <a
              key={p}
              href={telHref(p)}
              className={`mt-2 block rounded-md px-3 py-2 text-center font-bold ${
                i === 0 ? "bg-safety-500 text-white" : "border border-navy-200 text-navy-800"
              }`}
            >
              Call {p}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
