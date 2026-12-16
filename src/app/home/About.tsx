import Image from "next/image";
import { heroStats, meta, positioning } from "../content";
import { CountUp } from "../components/CountUp";
import { Words } from "../components/Words";

function Stat({ value, label, accent }: { value: string; label: string; accent: boolean }) {
  const m = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  return (
    <div className="border-t border-[var(--line-strong)] pt-4">
      <div className={`display text-[64px] md:text-[96px] leading-[0.9] ${accent ? "text-[var(--orange)]" : ""}`}>
        {m ? <CountUp to={Number(m[1])} suffix={m[2]} /> : value}
      </div>
      <p className="mt-2 max-w-[200px] text-[13px] leading-snug text-[var(--muted)]">{label}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="wrap scroll-mt-20 py-24 md:py-36">
      <div className="grid gap-10 md:grid-cols-12">
        <span className="tag md:col-span-2">(about)</span>

        {/* a small picture of the work instead of a portrait, until Yousaf sends one */}
        <div data-reveal="frame" className="relative aspect-[4/5] w-[180px] md:w-auto overflow-hidden rounded-[4px] bg-[var(--paper-3)] md:col-span-3">
          <Image src="/projects/ilmvault/1.png" alt="ilmVault for Institutions, built by Yousaf" fill sizes="(min-width: 768px) 25vw, 180px" className="frame-img object-cover object-left-top" />
        </div>

        <div className="md:col-span-7">
          <p data-reveal="words" className="text-[28px] md:text-[44px] font-medium leading-[1.08] tracking-[-0.02em]">
            <Words text={positioning.lead} />{" "}
            <Words text={positioning.body} offset={8} className="hl" />{" "}
            <Words text={positioning.tail} offset={24} className="dim" />
          </p>
          <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {meta.map((m) => (
              <div key={m.label} data-reveal="rise">
                <dt className="tag">{m.label}</dt>
                <dd className="mt-1 text-[14px] font-medium">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-20 md:mt-28 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {heroStats.map((s, i) => (
          <Stat key={s.label} value={s.value} label={s.label} accent={i === 1} />
        ))}
      </div>
    </section>
  );
}
