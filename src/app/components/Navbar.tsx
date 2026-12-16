"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Pixel from "./Pixel";
import { YZ } from "./pixelWords";
import Wordmark from "./Wordmark";
import { Arrow } from "./ui";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#story", label: "Story" },
  { href: "/projects", label: "Archive" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`absolute inset-0 -z-10 border-b transition-opacity duration-300 ${
          scrolled || open ? "opacity-100 border-white/10" : "opacity-0 border-transparent"
        } bg-[rgba(13,13,13,0.92)]`}
      />
      <div className="wrap grid h-[68px] md:h-[84px] grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div className="flex items-center gap-4">
          <Link href="/" onClick={() => setOpen(false)} aria-label="Yousaf Zahid, home">
            <Pixel word={YZ} id="nav-yz" ghost={false} className="h-[26px] md:h-[30px] w-auto" />
          </Link>
          <span className="hidden md:block h-px w-4 bg-white/60" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="mono text-[13px] md:text-[13px] font-medium text-white hover:text-[var(--lime)] py-3"
            aria-expanded={open}
            aria-controls="site-menu"
          >
            [{open ? "close" : "menu"}]
          </button>
        </div>

        <Link href="/" className="hidden sm:block text-[22px] md:text-[27px]" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <span className="sm:hidden" />

        <div className="flex justify-end">
          <Link href="/#contact" onClick={() => setOpen(false)} className="btn !h-[40px] md:!h-[46px] !gap-3 md:!gap-8">
            <span className="hidden md:inline">Get in touch</span>
            <span className="md:hidden">Talk</span>
            <span className="sq !h-[32px] !w-[32px] md:!h-[36px] md:!w-[36px] !bg-[var(--lime)] !text-[#0d0d0d]">
              <Arrow />
            </span>
          </Link>
        </div>
      </div>

      {open && (
        <div id="site-menu" className="hatch border-b border-white/10">
          <nav className="wrap grid gap-8 py-8 md:grid-cols-[1fr_auto] md:items-end md:py-12" aria-label="Main">
            <ul>
              {links.map((l, i) => (
                <li key={l.href} className="rise-in" style={{ ["--d" as string]: `${i * 50}ms` }}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="display group flex items-baseline gap-4 py-1 text-[9.5vw] md:text-[48px] leading-[0.9] hover:text-[var(--lime)]"
                  >
                    <span className="mono text-[13px] font-normal tracking-normal text-[var(--muted)] group-hover:text-[var(--lime)]">0{i + 1}</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mono text-[13px] leading-relaxed text-[var(--muted)]">
              <p className="lime">Available for work</p>
              <p>Full-time roles and freelance projects</p>
              <a href="/Yousaf-Zahid-CV.pdf" download className="link-u mt-3 inline-block text-white">Download CV</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
