"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#story", label: "Story" },
  { href: "/projects", label: "Archive" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open ? "bg-[var(--paper)] border-b border-[var(--line)]" : "border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="text-[15px] font-semibold tracking-tight" onClick={() => setOpen(false)}>
          Yousaf Zahid
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <span className="flex items-center gap-2 text-[13px] text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Available for work
          </span>
          <Link href="/#contact" className="btn-ink !h-10">
            Let&apos;s talk
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden -mr-2 flex h-11 w-11 items-center justify-center"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 h-[2px] w-6 bg-[var(--ink)] transition-transform duration-300 ${open ? "top-[5px] rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-[2px] w-6 bg-[var(--ink)] transition-transform duration-300 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
          </span>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[var(--line)] bg-[var(--paper)]">
          <nav className="wrap flex flex-col py-2" aria-label="Mobile">
            {[...links, { href: "/#contact", label: "Contact" }].map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="display py-3 text-[40px] border-b border-[var(--line)] last:border-0">
                {l.label}
              </Link>
            ))}
            <div className="flex gap-3 py-5">
              <a href="/Yousaf-Zahid-CV.pdf" download className="btn-line flex-1 justify-center">Download CV</a>
              <Link href="/#contact" onClick={() => setOpen(false)} className="btn-ink flex-1 justify-center">Let&apos;s talk</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
