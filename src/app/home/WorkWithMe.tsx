import Link from "next/link";
import { contact, services } from "../content";

export default function WorkWithMe() {
  return (
    <section data-reveal="sheet" className="ink-field relative mx-2 md:mx-4 rounded-[8px] py-20 md:py-28" aria-labelledby="wwm">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <h2 id="wwm" className="display text-[20vw] md:text-[11vw] xl:text-[160px] md:col-span-8">
            Work <span className="text-[var(--orange)]">with me</span>
          </h2>
          <p className="md:col-span-4 text-[15px] leading-relaxed text-[#bdbdb8] md:pb-4">
            Hand me a product, new or already running. I learn the codebase, fix what gets in users&apos; way, and keep
            shipping with the numbers in view.
          </p>
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-[6px] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.title} data-reveal="rise" style={{ ["--r" as string]: i * 4 }} className="bg-[var(--ink)] p-6 md:p-7 flex flex-col gap-10 min-h-[240px]">
              <span className="display text-[56px] leading-[0.85] text-[var(--orange)]">0{i + 1}</span>
              <div>
                <h3 className="text-[17px] font-semibold">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#a9a9a4]">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="#contact" className="btn-paper">Start a conversation</Link>
          <a href={contact.cv} download className="inline-flex h-11 items-center rounded-[6px] border border-white/25 px-5 text-[14px] font-semibold hover:bg-white/5">
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
