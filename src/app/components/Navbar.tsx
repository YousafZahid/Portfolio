"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#about", label: "About me" },
  { href: "/#work", label: "Work" },
  { href: "/#story", label: "Story" },
  { href: "/projects", label: "Archive" },
  { href: "/#contact", label: "Contact" },
];

/** The mark: two brackets that make a Y and a Z, drawn so it reads on the lilac field and on night alike. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#0e0b2e" />
      <path d="M8 8h5l3 5 3-5h5l-6 9v7h-4v-7z" fill="#c9bdf8" />
      <path d="M17 21h7v3h-7z" fill="#98bdf7" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="wrap flex items-center justify-between pt-4 md:pt-5">
          <Link href="/" onClick={() => setOpen(false)} className="pointer-events-auto" aria-label="Yousaf Zahid, home">
            <Mark className="h-9 w-9" />
          </Link>
          <div className="pointer-events-auto flex items-center gap-2">
            <Link href="/#contact" className="hidden sm:inline-flex h-9 items-center rounded-full bg-[var(--ink)] px-4 text-[13px] font-semibold text-[var(--lilac)]">
              Let&apos;s talk
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ink)]"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span className="relative block h-[10px] w-4">
                <span className={`absolute left-0 h-[1.5px] w-4 bg-[var(--lilac)] transition-transform duration-300 ${open ? "top-[4px] rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[1.5px] w-4 bg-[var(--lilac)] transition-transform duration-300 ${open ? "top-[4px] -rotate-45" : "top-[8px]"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* the reference's menu: night, big rows, a lilac band behind the row you are on */}
      <div
        className={`night fixed inset-0 z-40 flex flex-col justify-between pt-24 pb-8 transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)] ${
          open ? "opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav className="bars wrap" aria-label="Main">
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              data-first={i === 0 ? "" : undefined}
              className="bar-row display block border-b border-[var(--hair)] py-2 text-center text-[32px] md:text-[44px] leading-[1.1] tracking-[-0.03em] text-[var(--pale)]"
            >
              <span>{l.label}</span>
            </Link>
          ))}
        </nav>
        <div className="wrap flex flex-wrap items-end justify-between gap-4">
          <span className="text-[14px] text-[var(--pale-2)]">Yousaf Zahid, full stack developer</span>
          <div className="flex gap-3">
            <a href="/Yousaf-Zahid-CV.pdf" download className="btn-ghost">Download CV</a>
            <Link href="/#contact" onClick={() => setOpen(false)} className="btn-lilac">Let&apos;s talk</Link>
          </div>
        </div>
      </div>
    </>
  );
}
