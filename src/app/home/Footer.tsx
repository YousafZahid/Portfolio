import Link from "next/link";
import { contact } from "../content";

// The reference's footer: the name across the full width in pale type, its feet cut by the bar under it.
export default function Footer() {
  return (
    <footer className="mt-24 md:mt-32 overflow-hidden">
      <div className="wrap">
        <div className="overflow-hidden" aria-hidden="true">
          <span data-reveal="climb" className="display caps block whitespace-nowrap text-center text-[13vw] md:text-[96px] leading-[0.8] tracking-[-0.05em] text-[var(--pale)] -mb-[0.13em]">
            Yousaf Zahid
          </span>
        </div>
        <div className="flex flex-col gap-4 border-t border-[var(--hair)] py-6 text-[13px] text-[var(--pale-2)] md:flex-row md:items-center md:justify-between">
          <a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a>
          <nav className="flex flex-wrap gap-5" aria-label="Footer">
            <Link href="/#about" className="hover:text-white">About me</Link>
            <Link href="/#work" className="hover:text-white">Work</Link>
            <Link href="/projects" className="hover:text-white">Archive</Link>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
            <a href={contact.cv} download className="hover:text-white">CV</a>
          </nav>
          <span>© {new Date().getFullYear()} Yousaf Zahid</span>
        </div>
      </div>
    </footer>
  );
}
