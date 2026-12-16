import Image from "next/image";
import Link from "next/link";
import Pixel from "../components/Pixel";
import { YZ } from "../components/pixelWords";
import { Arrow, Btn, Lines, Shot } from "../components/ui";
import { heroStats, meta, positioning } from "../content";

// The stack as the reference's glowing app tiles, set on a checkerboard. Lit tiles are the ones he leads with.
const tiles: (null | { t: string; lit?: boolean })[] = [
  null, { t: "Py", lit: true }, null, { t: "Dj" }, null,
  { t: "Re" }, null, { t: "Nx", lit: true }, null, { t: "TS" },
  null, { t: "Pg" }, null, { t: "AWS", lit: true }, null,
  { t: "Dk" }, null, { t: "AI" }, null, { t: "Fa" },
];

export default function About() {
  const [years, revenue, products, sole] = heroStats;
  return (
    <section id="about" className="ground scroll-mt-20 pt-24 pb-16 md:pt-36 md:pb-24" aria-labelledby="about-h">
      <div className="wrap">
        {/* statement */}
        <div className="grid gap-10 md:grid-cols-12 md:items-center">
          <div className="mono order-2 text-[13px] md:text-[15px] leading-[1.5] text-[var(--muted)] md:order-1 md:col-span-4" data-reveal="rise">
            {meta.map((m) => (
              <p key={m.label}>
                <span className="text-white/90">{m.label}:</span> {m.value}
              </p>
            ))}
          </div>
          <Lines
            id="about-h"
            className="order-1 text-[10vw] md:order-2 md:col-span-8 md:text-[48px] tracking-[-0.045em]"
            lines={[
              { text: "New codebase.", indent: "md:pl-[6%]" },
              { text: <><span className="lime">Shipping</span> in</>, indent: "pl-[14%] md:pl-[26%]" },
              { text: "days.", indent: "pl-[4%] md:pl-[12%]" },
            ]}
          />
        </div>

        {/* tools panel beside the pitch */}
        <div className="mt-16 grid gap-6 md:mt-24 md:grid-cols-12 md:items-start">
          <div data-reveal="panel" className="hatch cut relative overflow-hidden p-6 md:col-span-6 md:p-10 border border-white/[0.06]">
            <div className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-start">
              <div>
                <h3 className="display text-[30px] md:text-[32px] leading-[0.9]">
                  Python and React,
                  <br />
                  taken to production
                </h3>
                <div className="mt-10 flex gap-5 md:mt-16">
                  <span className="display text-[32px] leading-[0.7] text-[var(--lime)]" aria-hidden="true">&ldquo;</span>
                  <figure>
                    <blockquote className="mono max-w-[300px] text-[13px] md:text-[13px] leading-[1.55] text-white/85">{positioning.tail}</blockquote>
                    <figcaption className="mono mt-4 text-[13px] text-[var(--lime)]">/ Yousaf Zahid</figcaption>
                  </figure>
                </div>
              </div>
              <ul className="grid grid-cols-5 gap-1.5 self-center" aria-label="Main stack">
                {tiles.map((x, i) =>
                  x ? (
                    <li
                      key={i}
                      title={x.t}
                      className={`grid h-11 w-11 place-items-center rounded-[10px] md:h-12 md:w-12 mono text-[13px] font-medium ${
                        x.lit
                          ? "bg-[#1f2410] text-[var(--lime)] shadow-[0_0_24px_-4px_rgba(218,255,0,0.45),inset_0_0_0_1px_rgba(218,255,0,0.35)]"
                          : "bg-[#1c1c1c] text-white/75 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07),0_10px_20px_-10px_rgba(0,0,0,0.8)]"
                      }`}
                    >
                      {x.t}
                    </li>
                  ) : (
                    <li key={i} aria-hidden="true" className="h-11 w-11 rounded-[10px] bg-white/[0.02] md:h-12 md:w-12" />
                  ),
                )}
              </ul>
            </div>
          </div>
          <div className="md:col-span-5 md:col-start-8 md:pt-2" data-reveal="rise" style={{ ["--r" as string]: 8 }}>
            <p className="mono text-[13px] md:text-[15px] leading-[1.55] text-white/90">
              {positioning.lead} {positioning.body}
            </p>
            <div className="mt-8">
              <Btn href="#work">See the work</Btn>
            </div>
          </div>
        </div>

        {/* who am I: three cut-corner cards */}
        <div className="mt-16 grid gap-4 md:mt-20 md:grid-cols-12 md:items-center">
          <div className="flex items-center gap-4 md:col-span-3">
            <span className="tagbox">Who am I</span>
            <span data-reveal="line" className="h-px flex-1 bg-white/50" />
          </div>

          <div className="grid gap-4 sm:grid-cols-3 md:col-span-9">
            {/* 1. portrait card */}
            <div data-reveal="panel" className="panel cut relative flex min-h-[380px] flex-col items-center justify-between p-6 md:min-h-[400px]">
              <Wordline />
              <div className="relative mt-5 aspect-[4/4.7] w-[64%] overflow-hidden bg-[linear-gradient(180deg,#daff00_0%,#e9ff7a_55%,#f4ffd0_100%)]">
                <Image src="/portrait.jpg" alt="Portrait of Yousaf Zahid" fill sizes="220px" className="object-cover grayscale contrast-[1.1] mix-blend-multiply" />
              </div>
              <p className="display -mt-5 relative z-10 self-end pr-1 text-[22px] md:text-[22px] leading-[0.92]">
                Hi, I&apos;m <span className="lime">Yousaf</span>.
                <br />
                Nice to meet you.
              </p>
            </div>

            {/* 2. the numbers */}
            <div data-reveal="panel" style={{ ["--r" as string]: 4 }} className="cut relative flex min-h-[380px] flex-col justify-between bg-[var(--lime-deep)] p-6 md:min-h-[400px]">
              <div className="flex items-center justify-between">
                <Pixel word={YZ} id="card-yz" ghost={false} className="h-7 w-auto" />
                <span className="block h-[22px] w-[44px] rounded-full border-[3px] border-white" aria-hidden="true" />
              </div>
              <p className="display pl-[18%] text-[22px] md:text-[24px] leading-[0.92]">
                Sole developer of <span className="lime">{sole.value}</span> products
              </p>
              <div>
                <div className="flex items-end gap-3">
                  <span className="display text-[44px] leading-[0.8]">
                    {revenue.value.replace("x", "")}
                    <span className="lime">x</span>
                  </span>
                  <span className="mono pb-1 text-[13px] leading-[1.4] text-white/70">{revenue.label}</span>
                </div>
                <div className="mono mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-[12px] leading-[1.4] text-white/60">
                  <p><span className="block text-[13px] text-white">{years.value}</span>{years.label}</p>
                  <p><span className="block text-[13px] text-white">{products.value}</span>{products.label}</p>
                </div>
              </div>
            </div>

            {/* 3. latest case study */}
            <Link
              href="/projects/hullawave"
              data-reveal="panel"
              style={{ ["--r" as string]: 8 }}
              className="panel cut group relative flex min-h-[380px] flex-col justify-between p-6 md:min-h-[400px]"
            >
              <div className="flex items-start justify-between">
                <span className="mono text-[13px] leading-[1.3] text-white/70">
                  View
                  <br />
                  case study
                </span>
                <span className="grid h-9 w-9 place-items-center bg-[var(--btn-2)] text-[var(--lime)] transition-colors group-hover:bg-[var(--lime)] group-hover:text-black">
                  <Arrow />
                </span>
              </div>
              <div className="relative">
                <p className="mono text-[22px] leading-[1.05]">
                  HullaWave/
                  <br />
                  <span className="lime">-8x</span>
                </p>
                <Shot src="/projects/hullawave/main.png" alt="HullaWave screenshot" sizes="240px" className="mt-3 ml-[12%] aspect-[4/3.2] w-[70%]" />
                <p className="display absolute bottom-[-6px] right-0 text-[22px] leading-[0.92] text-right">
                  Built solo,
                  <br />
                  <span className="lime">workers</span> to billing
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Wordline() {
  return (
    <span className="font-[family-name:var(--font-display)] text-[15px] font-semibold uppercase tracking-[-0.02em]">
      Yousaf <span className="text-[var(--lime)]">/</span> Zahid
    </span>
  );
}
