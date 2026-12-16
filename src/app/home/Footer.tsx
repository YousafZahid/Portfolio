import Link from "next/link";
import { contact } from "../content";
import { Logo } from "../components/Navbar";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--bg-2)] bg-[url('/img/grain-light.png'),radial-gradient(50%_90%_at_50%_120%,rgba(241,179,60,0.12),transparent_70%)] bg-[length:160px_160px,100%_100%] pt-16 md:pt-20">
      <div className="wrap">
        <p className="kicker">
          <span className="hl">$</span> mail yousaf
        </p>
        <a href={`mailto:${contact.email}`} className="mt-4 block overflow-hidden" aria-label={`Email ${contact.email}`}>
          <span className="block whitespace-nowrap text-[6.4vw] font-bold leading-[1.05] tracking-[-0.04em] transition-colors hover:text-[var(--yellow)] lg:text-[4.6vw] xl:text-[60px]">
            {contact.email.split("@")[0]}
            <span className="hl">@</span>
            {contact.email.split("@")[1]}
          </span>
        </a>
        <div className="mt-14 flex flex-col gap-5 border-t border-[var(--line)] py-8 text-[13.5px] text-[var(--muted)] md:flex-row md:items-center md:justify-between">
          <span className="flex items-center gap-4">
            <Logo />
            <span>© {new Date().getFullYear()} Yousaf Zahid · Lahore, Pakistan · UTC+5</span>
          </span>
          <nav className="flex flex-wrap gap-6" aria-label="Footer">
            <Link href="/#work" className="hover:text-[var(--text)]">Work</Link>
            <Link href="/projects" className="hover:text-[var(--text)]">Archive</Link>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">GitHub</a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">LinkedIn</a>
            <a href={contact.cv} download className="hover:text-[var(--text)]">CV</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
