import Link from "next/link";
import Pixel from "../components/Pixel";
import { YOUSAF } from "../components/pixelWords";
import Wordmark from "../components/Wordmark";
import LocalTime from "../components/LocalTime";
import { contact } from "../content";

const nav = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/projects", label: "Archive" },
  { href: "/#contact", label: "Contact" },
];

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="field-dark relative overflow-hidden pt-16 md:pt-24">
      <div className="wrap relative z-10">
        <div className="relative mx-auto max-w-[1300px] bg-[rgba(13,13,13,0.94)]">
          <span className="block h-2 w-full bg-[var(--lime)]" aria-hidden="true" />
          <div className="grid gap-12 px-6 py-12 md:grid-cols-12 md:px-[6%] md:py-16">
            <div className="md:col-span-4">
              <Link href="/" className="text-[22px] md:text-[32px]">
                <Wordmark />
              </Link>
              <p className="mt-5 max-w-[260px] text-[16px] md:text-[17px] leading-[1.25] text-white/85">
                Full stack developer who owns products and grows them.
              </p>
              <div className="mt-10 flex gap-5 text-white">
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-[var(--lime)]">
                  <Icon d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3.3 6.7H5v8.6h2.3V9.7ZM6.2 5.6a1.3 1.3 0 1 0 0 2.7 1.3 1.3 0 0 0 0-2.7Zm12.8 7.4c0-2.3-1.2-3.5-3-3.5-1.4 0-2 .8-2.4 1.3V9.7h-2.3v8.6h2.3v-4.6c0-1.2.5-2 1.6-2 1 0 1.5.7 1.5 2v4.6H19V13Z" />
                </a>
                <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-[var(--lime)]">
                  <Icon d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
                </a>
              </div>
            </div>

            <div className="md:col-span-8">
              <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 border-b border-white/10 pb-8 md:justify-between">
                {nav.map((n, i) => (
                  <Link key={n.href} href={n.href} className={`display text-[24px] md:text-[26px] tracking-[-0.03em] hover:text-[var(--lime)] ${i === 0 ? "text-[var(--lime)]" : ""}`}>
                    {n.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 grid gap-8 sm:grid-cols-[auto_1fr_auto] sm:gap-10">
                <span className="display text-[24px]">Contact</span>
                <div className="mono text-[13px] md:text-[13px] leading-[1.7] text-white/75">
                  <a href={`mailto:${contact.email}`} className="block hover:text-[var(--lime)]">{contact.email}</a>
                  <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="block hover:text-[var(--lime)]">{contact.phone}</a>
                  <span className="block">Lahore, Pakistan</span>
                  <a href={contact.cv} download className="block hover:text-[var(--lime)]">Download CV</a>
                </div>
                <div className="mono text-[13px] md:text-[13px] leading-[1.7]">
                  <span className="block">Available for work</span>
                  <span className="block">
                    Local time <span className="lime"><LocalTime variant="inline" /></span>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="mx-6 flex flex-col gap-2 border-t border-white/10 py-6 text-[13px] text-white/60 sm:flex-row sm:justify-between md:mx-[6%]">
            <span>© {new Date().getFullYear()} Yousaf Zahid</span>
            <span>Python, React and the numbers in view.</span>
          </div>
        </div>
      </div>

      {/* the closing pixel wordmark */}
      <div data-reveal="pix-end" className="wrap relative -mt-2 pt-6 pb-6 md:-mt-6">
        <Pixel word={YOUSAF} id="foot-word" className="block h-auto w-full" />
      </div>
    </footer>
  );
}
