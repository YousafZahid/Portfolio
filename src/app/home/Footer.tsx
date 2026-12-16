import Link from "next/link";
import { contact } from "../content";

export default function Footer() {
  return (
    <footer className="ink-field mt-0 overflow-hidden pt-16 md:pt-24">
      <div className="wrap">
        <p className="tag !text-[#8a8a85]">(the fastest way to reach me)</p>
        <a href={`mailto:${contact.email}`} className="mt-4 block overflow-hidden" aria-label={`Email ${contact.email}`}>
          <span data-reveal="climb" className="display block whitespace-nowrap text-[8.4vw] leading-[0.95] hover:text-[var(--orange)] transition-colors">
            {contact.email}
          </span>
        </a>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 py-8 text-[13px] text-[#a9a9a4] md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Yousaf Zahid</span>
          <nav className="flex flex-wrap gap-6" aria-label="Footer">
            <Link href="/#work" className="hover:text-white">Work</Link>
            <Link href="/projects" className="hover:text-white">Archive</Link>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
            <a href={contact.cv} download className="hover:text-white">CV</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
