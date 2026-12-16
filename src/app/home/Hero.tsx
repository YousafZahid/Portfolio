import Image from "next/image";
import Link from "next/link";
import { clients, contact, positioning } from "../content";

type Card =
  | { kind: "shot"; src: string; label: string }
  | { kind: "poster"; tone: "ink" | "orange" | "paper"; lines: string[]; small: string };

// Real screenshots of his products between poster cards that carry his own positioning. The centre card is the 3x.
const cards: Card[] = [
  { kind: "shot", src: "/projects/deelmap/main.png", label: "Deelmap" },
  { kind: "poster", tone: "ink", lines: ["Own the", "product.", "Grow the", "numbers."], small: "How I work" },
  { kind: "shot", src: "/projects/ilmvault/main.png", label: "ilmVault for Institutions" },
  { kind: "shot", src: "/projects/transword/main.png", label: "TransWord" },
  { kind: "poster", tone: "orange", lines: ["3x", "revenue"], small: "TransWord, while I led development" },
  { kind: "shot", src: "/projects/rislix/main.png", label: "Rislix" },
  { kind: "poster", tone: "ink", lines: ["Sole", "developer", "of four", "products."], small: "HullaWave, Kahlo, ilmVault for Institutions, Rislix" },
  { kind: "shot", src: "/projects/8x-signals/main.png", label: "8x Signals" },
  { kind: "poster", tone: "paper", lines: ["New", "codebase.", "Shipping", "in days."], small: "Kahlo: taken over and rebuilt in two weeks" },
];

const name = "Yousaf Zahid";

function NameLine({ text, start }: { text: string; start: number }) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <span key={i} className="name-mask">
          <span className="name-letter" style={{ ["--i" as string]: start + i }}>
            {ch === " " ? " " : ch}
          </span>
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const [first, last] = name.split(" ");
  return (
    <section className="relative overflow-hidden pt-24 md:pt-28" aria-label="Introduction">
      <div className="wrap">
        <h1 className="display whitespace-nowrap text-[30.5vw] md:text-[17.6vw] xl:text-[min(17.6vw,252px)] leading-[0.82]">
          <span className="block md:inline">
            <NameLine text={first} start={0} />
          </span>
          <span className="hidden md:inline">
            <NameLine text={" "} start={6} />
          </span>
          <span className="block md:inline">
            <NameLine text={last} start={7} />
          </span>
          <span className="sr-only">, full stack developer</span>
        </h1>
        <div className="fade-in mt-5 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[var(--muted)]" style={{ ["--d" as string]: "650ms" }}>
          <span>Full stack developer, Lahore. Python and React.</span>
          <span className="flex items-center gap-2 md:hidden">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Available for work
          </span>
          <span className="hidden md:inline">(2024 to now)</span>
        </div>
      </div>

      {/* the arc */}
      <div className="arc-stage relative mt-10 md:mt-14 h-[300px] md:h-[440px] overflow-hidden fade-in" style={{ ["--d" as string]: "450ms" }}>
        <div className="arc-ring h-full [--r:600px] md:[--r:1000px]">
          {cards.map((c, i) => {
            const k = i - (cards.length - 1) / 2;
            return (
              <div
                key={i}
                className="arc-card w-[180px] h-[230px] md:w-[300px] md:h-[380px] overflow-hidden rounded-[4px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]"
                style={{ ["--k" as string]: k }}
              >
                {c.kind === "shot" ? (
                  <div className="relative h-full w-full bg-[var(--paper-3)]">
                    <Image src={c.src} alt={c.label} fill sizes="300px" className="object-cover object-left-top" priority={Math.abs(i - 4) < 2} />
                    <span className="absolute bottom-2 left-2 rounded-[3px] bg-[var(--paper)] px-2 py-1 text-[11px] font-medium">{c.label}</span>
                  </div>
                ) : (
                  <div
                    className={`flex h-full w-full flex-col justify-between p-4 md:p-6 ${
                      c.tone === "ink" ? "ink-field" : c.tone === "orange" ? "bg-[var(--orange)] text-[var(--ink)]" : "bg-[#f7f7f5] text-[var(--ink)]"
                    }`}
                  >
                    <p className={`display ${c.lines.length > 2 ? "text-[30px] md:text-[52px]" : "text-[46px] md:text-[84px]"}`}>
                      {c.lines.map((l) => (
                        <span key={l} className="block">{l}</span>
                      ))}
                    </p>
                    <p className="text-[10px] md:text-[12px] leading-snug opacity-75">{c.small}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="wrap mt-8 md:mt-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <p className="fade-in max-w-[420px] text-[15px] leading-relaxed" style={{ ["--d" as string]: "800ms" }}>
          {positioning.lead} {positioning.body}
        </p>
        <div className="fade-in flex flex-wrap gap-3" style={{ ["--d" as string]: "900ms" }}>
          <Link href="#work" className="btn-ink">See the work</Link>
          <a href={contact.cv} download className="btn-line">Download CV</a>
        </div>
      </div>

      {/* clients, set the way the reference sets its logo row: each name in its own voice */}
      <div className="mt-14 md:mt-20 border-y border-[var(--line)] py-5 overflow-hidden" aria-label="Clients">
        <div className="marquee flex w-max items-center">
          {[0, 1].map((dup) => (
            <ul key={dup} className="flex shrink-0 items-center gap-14 pr-14 md:gap-24 md:pr-24" aria-hidden={dup === 1}>
              <li className="tag shrink-0">(clients and teams)</li>
              {clients.map((c, i) => (
                <li key={c} className={`shrink-0 whitespace-nowrap text-[var(--ink-3)] ${clientStyle[i % clientStyle.length]}`}>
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

const clientStyle = [
  "font-serif italic text-[22px]",
  "display text-[26px]",
  "font-mono uppercase tracking-[0.2em] text-[13px]",
  "font-semibold text-[19px] tracking-tight",
  "font-serif text-[21px]",
  "display text-[24px] tracking-wide",
];
