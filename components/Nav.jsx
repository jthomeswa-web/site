"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Wordmark from "./Wordmark";
import { mainNav } from "@/lib/site";

// A page is "active" for exact matches, or for its own sub-paths — none of
// our routes are nested today, but this keeps it correct if that changes.
function isActivePath(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname?.startsWith(`${href}/`);
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    // Always solid so the header stays legible and easy to navigate over
    // any hero photo — a light shadow deepens slightly once scrolled.
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-navy transition-shadow duration-300 ${
        scrolled || open ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">
        {/* Brand */}
        <Wordmark light />

        {/* Desktop nav + CTA, grouped so they always keep a fixed gap
            between them regardless of viewport width. */}
        <div className="hidden lg:flex items-center gap-10 xl:gap-14">
          <nav className="flex items-center gap-7 xl:gap-9">
            {mainNav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap border-b pb-1 text-sm uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "border-gold text-gold"
                      : "border-transparent text-white/90 hover:border-gold/50 hover:text-gold"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link href="/contact" className="btn-gold !py-2.5 !px-6 text-xs whitespace-nowrap">
            Schedule Free Consultation
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-white p-2"
        >
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-6 bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-white transition ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <nav className="lg:hidden bg-navy border-t border-white/10">
          <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-1 px-6 py-6 md:px-10">
            {mainNav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`border-l-2 py-2 pl-3 text-base uppercase tracking-[0.14em] transition-colors ${
                    active ? "border-gold text-gold" : "border-transparent text-white/90 hover:text-gold"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-gold mt-4 w-full">
              Schedule Free Consultation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
