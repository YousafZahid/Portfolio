import Link from "next/link";
import { contact, services } from "../content";

// The reference's menu again, at full size: each kind of work is a row, and the lilac band follows the pointer.
export default function WorkWithMe() {
  return (
    <section className="wrap pt-24 md:pt-32" aria-labelledby="wwm">
      <div className="h-row">
        <h2 id="wwm" className="h-sec">Work with me</h2>
        <span className="label">Full-time or freelance</span>
      </div>
      <div className="frame p-2 md:p-3">
        <div className="grid gap-4 px-2 pb-4 pt-2 md:grid-cols-12 md:items-end">
          <p className="md:col-span-7 measure text-[16px] md:text-[17px] font-medium leading-[1.55] text-white">
            Hand me a product, new or already running. I learn the codebase, fix what gets in users&apos; way, and keep
            shipping with the numbers in view.
          </p>
          <div className="md:col-span-5 flex flex-wrap gap-2 md:justify-end">
            <Link href="#contact" className="btn-lilac">Start a conversation</Link>
            <a href={contact.cv} download className="btn-ghost">Download CV</a>
          </div>
        </div>
        <ol className="bars">
          {services.map((s, i) => (
            <li
              key={s.title}
              data-first={i === 0 ? "" : undefined}
              tabIndex={0}
              className="bar-row grid gap-2 md:grid-cols-12 md:items-center rounded-[4px] border-t border-[var(--hair)] px-3 py-5 md:px-4 md:py-6 text-[var(--pale)] outline-none"
            >
              <span className="text-[13px] text-[var(--pale-2)] md:col-span-1">0{i + 1}</span>
              <h3 className="display text-[22px] md:text-[26px] leading-[1.1] tracking-[-0.02em] md:col-span-5">{s.title}</h3>
              <p className="text-[15px] leading-relaxed md:col-span-6">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
