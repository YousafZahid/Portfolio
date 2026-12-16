import { clients, heroStats, meta, positioning } from "../content";
import { CountUp } from "../components/CountUp";
import { Words } from "../components/Words";

// The reference's "about myself": a dark frame holding four field-coloured number tiles.
// Every figure and chip is from content.ts.
const chips: Record<string, string[]> = {
  "Shipping production software": ["Since 2024"],
  "Revenue growth at TransWord": ["Lead developer"],
  "Products worked on": ["8x", "ilmMind", "TransWord", "Rislix"],
  "Products as sole developer": ["HullaWave", "Kahlo", "ilmVault for Institutions", "Rislix"],
};

function Tile({ value, label, i }: { value: string; label: string; i: number }) {
  const m = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const right = i % 2 === 1;
  return (
    <div data-reveal="tile" style={{ ["--r" as string]: (i % 2) * 5 }} className={`tile flex min-h-[170px] md:min-h-[200px] flex-col justify-between rounded-[6px] p-5 md:p-7 ${right ? "md:items-end md:text-right" : ""}`}>
      <div className="h-num">
        {m ? <CountUp to={Number(m[1])} suffix={m[2]} /> : value}
      </div>
      <div>
        <p className="text-[16px] md:text-[17px] font-semibold tracking-[-0.01em]">{label}</p>
        <div className={`mt-3 flex flex-wrap gap-1.5 ${right ? "md:justify-end" : ""}`}>
          {(chips[label] ?? []).map((c) => (
            <span key={c} className="chip text-[var(--ink-muted)]">{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="wrap scroll-mt-16 pt-20 md:pt-28">
      <div className="h-row">
        <h2 className="h-sec">About me</h2>
        <span className="label">Full stack developer, Lahore</span>
      </div>
      <div className="frame p-2 md:p-3">
        <div className="hidden md:flex justify-between px-2 pb-3 pt-1 gap-6">
          {meta.map((m) => (
            <span key={m.label} className="label">
              {m.label}: <span className="text-[var(--pale)]">{m.value}</span>
            </span>
          ))}
        </div>
        <div className="grid gap-2 md:grid-cols-2">
          {heroStats.map((s, i) => (
            <Tile key={s.label} value={s.value} label={s.label} i={i} />
          ))}
        </div>
      </div>

      <div className="mt-14 md:mt-20 grid gap-6 md:grid-cols-12">
        <dl className="md:hidden grid gap-3">
          {meta.map((m) => (
            <div key={m.label} className="flex justify-between gap-4 border-b border-[var(--hair)] pb-3 text-[13px]">
              <dt className="text-[var(--pale-2)]">{m.label}</dt>
              <dd className="text-right">{m.value}</dd>
            </div>
          ))}
        </dl>
        <span className="label md:col-span-3">How I work</span>
        <p data-reveal="words" className="md:col-span-9 measure text-[20px] md:text-[22px] font-medium leading-[1.45] tracking-[-0.01em]">
          <Words text={positioning.lead} className="text-white" />{" "}
          <Words text={positioning.body} offset={8} className="text-[var(--lilac)]" />{" "}
          <Words text={positioning.tail} offset={24} className="text-[var(--pale-3)]" />
        </p>
      </div>

      {/* clients and teams drift past */}
      <div className="mt-14 md:mt-20 overflow-hidden border-y border-[var(--hair)] py-5" aria-label="Clients and teams">
        <div className="marquee flex w-max items-center">
          {[0, 1].map((dup) => (
            <ul key={dup} className="flex shrink-0 items-center gap-12 pr-12 md:gap-20 md:pr-20" aria-hidden={dup === 1}>
              <li className="label shrink-0">Clients and teams</li>
              {clients.map((c) => (
                <li key={c} className="display shrink-0 whitespace-nowrap text-[20px] md:text-[24px] tracking-[-0.02em] text-[var(--pale)]">
                  {c}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
