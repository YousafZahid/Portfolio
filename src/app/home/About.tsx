import { clients, faq, meta, positioning } from "../content";

// whoami, printed the way the hero's feed prints products
const rows: [string, string][] = [
  ...meta.map((m) => [m.label.toLowerCase(), m.value] as [string, string]),
  ["works in", faq[2].a],
  ["open to", faq[1].a.replace("Both. ", "")],
];

export default function About() {
  return (
    <section id="about" className="wrap scroll-mt-20 py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <span className="path">about</span>
          <p data-reveal="head" className="mt-6 max-w-[34ch] text-[22px] font-semibold leading-[1.3] tracking-[-0.025em] md:text-[28px]">
            {positioning.lead} <span className="hl">{positioning.body}</span>{" "}
            <span className="text-[var(--muted)]">{positioning.tail}</span>
          </p>
        </div>

        <div className="lg:col-span-5 lg:pt-12">
          <div data-reveal="rise" className="panel overflow-hidden rounded-[14px]">
            <div className="flex h-[42px] items-center gap-3 border-b border-[var(--line)] bg-[var(--bg-2)] px-4">
              <span className="win-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="kicker">
                <span className="hl">$</span> whoami
              </span>
            </div>
            <dl className="divide-y divide-[var(--line)]">
              {rows.map(([k, v], i) => (
                <div key={k} data-reveal="type" style={{ ["--r" as string]: i * 4 }} className="grid grid-cols-[104px_1fr] gap-4 px-4 py-3.5">
                  <dt className="mono text-[12px] text-[var(--muted)]">{k}</dt>
                  <dd className="text-[14px] leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="mt-16 flex flex-wrap items-center gap-x-3 gap-y-3 border-t border-[var(--line)] pt-6 md:mt-20">
        <span className="kicker mr-3">clients and teams</span>
        {clients.map((c, i) => (
          <span key={c} data-reveal="rise" style={{ ["--r" as string]: i * 2 }} className="mono rounded-[6px] border border-[var(--line-2)] px-3 py-1.5 text-[13px] text-[var(--text-2)]">
            <span className="hl">[</span>
            {c}
            <span className="hl">]</span>
          </span>
        ))}
      </div>
    </section>
  );
}
