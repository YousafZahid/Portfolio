import Image from "next/image";
import Link from "next/link";
import BrowserWindow from "../components/BrowserWindow";

// The reference's hero: the name set huge across a lilac field, the nav running between its two lines, and a
// cut-out portrait standing in front of it. Its own touch here: two of his latest products float
// in the field as live browser windows. The portrait is a placeholder silhouette until Yousaf sends a cut-out:
// replace public/portrait.png (transparent PNG, 4:5) and nothing else changes.

const nav = [
  { href: "#about", label: "About me" },
  { href: "#work", label: "Work" },
  { href: "#story", label: "Story" },
  { href: "/projects", label: "Archive" },
  { href: "#contact", label: "Contact" },
];

function Letters({ text, start }: { text: string; start: number }) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <span key={i} className="name-mask">
          <span className="name-letter" style={{ ["--i" as string]: start + i }}>
            {ch}
          </span>
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  return (
    <section className="field relative h-[100svh] min-h-[640px] overflow-hidden" aria-label="Introduction">
      {/* the name, behind everything */}
      <h1 className="display caps absolute inset-x-0 top-[76px] md:top-[60px] text-center text-[22vw] md:text-[min(18vw,31svh)] leading-[0.8] tracking-[-0.055em] text-[var(--ink)]">
        <span className="block">
          <Letters text="Yousaf" start={0} />
        </span>
        {/* the nav between the lines, as in the reference */}
        <nav aria-label="Sections" className="fade-in relative z-20 mx-auto hidden md:flex w-[min(calc(100vw-var(--gutter)*2),1000px)] items-center justify-between py-[0.6svh] font-sans text-[13px] font-medium normal-case tracking-normal leading-none" style={{ ["--d" as string]: "700ms" }}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="link-u bg-[length:0%_1px] transition-[background-size] duration-300 hover:bg-[length:100%_1px]">
              {n.label}
            </Link>
          ))}
        </nav>
        <span className="block mt-[0.06em] md:mt-0">
          <Letters text="Zahid" start={6} />
        </span>
        <span className="sr-only">, full stack developer</span>
      </h1>

      {/* two of his products, live, floating in the field */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        <div className="fade-in absolute left-[max(var(--gutter),calc(50vw-640px))] top-[58%] w-[min(20vw,280px)]" style={{ ["--d" as string]: "900ms" }}>
          <div className="float" style={{ ["--rot" as string]: "-5deg" }}>
            <BrowserWindow src="/projects/hullawave/main.png" url="hullawave.com" alt="" sizes="320px" />
          </div>
        </div>
        <div className="fade-in absolute right-[max(var(--gutter),calc(50vw-640px))] top-[52%] w-[min(18vw,260px)]" style={{ ["--d" as string]: "1050ms" }}>
          <div className="float" style={{ ["--rot" as string]: "4deg", ["--fd" as string]: "-4.5s" }}>
            <BrowserWindow src="/projects/kahlo/main.png" url="kahlomotion.com" alt="" sizes="290px" />
          </div>
        </div>
      </div>

      {/* the portrait slot, in front of the name */}
      <div className="portrait-rise absolute bottom-0 left-1/2 z-10 h-[70svh] md:h-[76svh] aspect-[4/5] -translate-x-1/2">
        <div className="relative h-full w-full">
          <Image src="/portrait.png" alt="" fill priority sizes="(min-width: 768px) 62svh, 52svh" className="object-contain object-bottom" />
          <span className="absolute left-1/2 top-[24%] -translate-x-1/2 whitespace-nowrap rounded-full border border-dashed border-white/50 px-3 py-1 text-[11px] font-medium text-white/80">
            Portrait placeholder
          </span>
        </div>
      </div>

      {/* the line over the portrait */}
      <p className="fade-in absolute inset-x-0 bottom-[10svh] md:bottom-[9svh] z-20 px-6 text-center font-[family-name:var(--font-display)] text-[24px] md:text-[28px] font-semibold leading-[1.02] tracking-[-0.03em] text-white" style={{ ["--d" as string]: "800ms" }}>
        Full stack developer
        <br />
        who owns products
      </p>

      {/* corner notes */}
      <div className="fade-in absolute bottom-11 left-[max(var(--gutter),calc(50vw-640px))] z-20 hidden sm:block text-[12px] md:text-[13px] leading-[1.3]" style={{ ["--d" as string]: "900ms" }}>
        <span className="block text-[var(--ink-muted)]">Lahore, Pakistan</span>
        <span className="block font-semibold">Open to remote</span>
      </div>
      <div className="fade-in absolute bottom-11 right-[max(var(--gutter),calc(50vw-640px))] z-20 hidden sm:block text-right text-[12px] md:text-[13px] leading-[1.3]" style={{ ["--d" as string]: "950ms" }}>
        <span className="block text-[var(--ink-muted)]">Python and React</span>
        <span className="block font-semibold">Sole developer of four products</span>
      </div>
    </section>
  );
}
