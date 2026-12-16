"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#story", label: "Story" },
  { href: "/#toolbox", label: "Toolbox" },
  { href: "/projects", label: "Archive" },
];

export function Logo() {
  return (
    <span className="mono text-[15px] font-medium tracking-tight">
      <span className="hl">[</span>yousaf<span className="hl">]</span>
    </span>
  );
}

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
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
        scrolled || open ? "border-[var(--line)] bg-[rgba(17,17,17,0.94)]" : "border-transparent"
      }`}
    >
      <div className="wrap flex h-[68px] items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <Link href="/" onClick={() => setOpen(false)} aria-label="Yousaf Zahid, home">
            <Logo />
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-[14px]" aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-[var(--text-2)] transition-colors hover:text-[var(--text)]">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-5">
          <span className="kicker flex items-center gap-2">
            <span className="pulse h-[7px] w-[7px] rounded-full bg-[var(--yellow)]" />
            available for work
          </span>
          <Link href="/#contact" className="btn-c">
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
            <span className={`absolute left-0 h-[2px] w-6 bg-[var(--text)] transition-transform duration-300 ${open ? "top-[5px] rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-[2px] w-6 bg-[var(--text)] transition-transform duration-300 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
          </span>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[var(--line)] bg-[var(--bg)]">
          <nav className="wrap flex flex-col py-2" aria-label="Mobile">
            {[...links, { href: "/#contact", label: "Contact" }].map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-[var(--line)] py-4 text-[28px] font-semibold tracking-[-0.03em] last:border-0"
              >
                <span className="kicker">0{i + 1}</span>
                {l.label}
              </Link>
            ))}
            <div className="flex gap-3 py-5">
              <a href="/Yousaf-Zahid-CV.pdf" download className="btn-o flex-1">Download CV</a>
              <Link href="/#contact" onClick={() => setOpen(false)} className="btn-y flex-1">Let&apos;s talk</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
