import Link from "next/link";
import { contact, services } from "../content";

// Blocks of work, set like the reference's pricing blocks, without prices.
export default function WorkWithMe() {
  return (
    <section aria-labelledby="wwm" className="wrap">
      <div className="relative overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--bg-2)] bg-[url('/img/grain-light.png'),radial-gradient(60%_80%_at_0%_0%,rgba(241,179,60,0.14),transparent_70%),linear-gradient(to_right,rgba(238,235,228,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(238,235,228,0.035)_1px,transparent_1px)] bg-[length:160px_160px,100%_100%,48px_48px,48px_48px] px-5 py-14 md:px-12 md:py-20">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <span className="path">work-with-me</span>
            <h2 id="wwm" data-reveal="head" className="h-sec mt-5 !text-[clamp(40px,5vw,72px)]">
              Work <span className="accent">with me.</span>
            </h2>
          </div>
          <p className="text-[16px] leading-relaxed text-[var(--text-2)] md:col-span-5 md:pb-2">
            Hand me a product, new or already running. I learn the codebase, fix what gets in users&apos; way, and keep
            shipping with the numbers in view.
          </p>
        </div>

        <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li
              key={s.title}
              data-reveal="rise"
              style={{ ["--r" as string]: i * 4 }}
              className={`flex min-h-[260px] flex-col justify-between rounded-[14px] border p-6 ${
                i === 3 ? "border-[var(--yellow)] bg-[var(--yellow)] text-[var(--yellow-ink)]" : "panel"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`mono text-[12px] ${i === 3 ? "" : "text-[var(--yellow)]"}`}>block 0{i + 1}</span>
                {i === 3 && <span className="mono rounded-[4px] bg-[var(--yellow-ink)] px-2 py-0.5 text-[11px] text-[var(--yellow)]">Kahlo, in two weeks</span>}
              </div>
              <div>
                <h3 className="h-card text-[21px] leading-tight">{s.title}</h3>
                <p className={`mt-3 text-[14.5px] leading-relaxed ${i === 3 ? "text-[rgba(26,19,5,0.78)]" : "text-[var(--muted)]"}`}>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="#contact" className="btn-y">Start a conversation</Link>
          <a href={contact.cv} download className="btn-o">Download CV</a>
        </div>
      </div>
    </section>
  );
}
