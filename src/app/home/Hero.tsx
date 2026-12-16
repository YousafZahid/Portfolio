import Image from "next/image";
import Pixel from "../components/Pixel";
import { YOUSAF } from "../components/pixelWords";
import LocalTime from "../components/LocalTime";
import { Btn } from "../components/ui";
import { clients, contact } from "../content";
import HeroCarousel from "./HeroCarousel";

// Hero proportions measured from reference 8 at 1440: the stage is ~74vw tall, hairlines at the gutters, 26.5% and
// 74.5%, the pixel wordmark across 34-52% of the height, the headline from 58%, the product card on the right rail.
const rails = ["left-[var(--gutter)]", "left-[26.5%]", "left-[74.5%]", "right-[var(--gutter)]"];

const head = [
  { text: "Own the", indent: "" },
  { text: "product. Grow the", indent: "md:pl-[10.4%]" },
  { text: "numbers.", indent: "pl-[4%] md:pl-[4.2%]", lime: true },
];

export default function Hero() {
  return (
    <section className="field-dark relative overflow-hidden" aria-label="Introduction">
      <div className="frame relative flex min-h-[100svh] flex-col md:block md:h-[max(720px,min(74vw,100svh))] md:min-h-0">
        {/* hairline rails */}
        {rails.map((r, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`absolute top-0 bottom-0 w-px bg-white/[0.07] ${r} ${i === 1 || i === 2 ? "hidden md:block" : ""}`}
          />
        ))}

        {/* top captions */}
        <div className="wrap relative z-20 mt-[92px] grid grid-cols-2 gap-4 md:absolute md:inset-x-0 md:top-[21%] md:mt-0 md:block">
          <p
            className="mono rise-in text-[13px] leading-[1.5] text-white/90 md:absolute md:left-[var(--gutter)] md:text-[15px]"
            style={{ ["--d" as string]: "500ms" }}
          >
            <span className="block">Full stack developer.</span>
            <span className="block">Python and React.</span>
            <span className="block">Lahore, open to remote.</span>
          </p>
          <div
            className="mono rise-in text-right text-[13px] leading-[1.5] text-white/90 md:absolute md:left-[74.5%] md:text-left md:text-[15px]"
            style={{ ["--d" as string]: "600ms" }}
          >
            <LocalTime />
          </div>
        </div>

        {/* the pixel wordmark, behind the portrait */}
        <div className="relative z-0 mt-6 md:absolute md:inset-x-0 md:top-[34%] md:mt-0">
          <div className="hero-word pl-[var(--gutter)]">
            <Pixel
              word={YOUSAF}
              id="hero-word"
              label="Yousaf"
              className="pix-render block h-[11.5vw] w-auto max-w-none md:h-[min(10.4vw,150px)]"
            />
          </div>
        </div>

        {/* portrait slot: public/portrait.jpg, graded to black and white whatever photo goes there */}
        <div className="hero-portrait pointer-events-none absolute left-1/2 top-[120px] z-10 w-[80vw] -translate-x-1/2 md:top-[17%] md:w-[min(46vw,640px)]">
          <div className="portrait-in relative aspect-[4/5] [mask-image:radial-gradient(46%_50%_at_50%_44%,#000_40%,transparent_88%)]">
            <Image src="/portrait.jpg" alt="" fill priority sizes="(min-width: 768px) 46vw, 88vw" className="object-cover grayscale contrast-[1.1]" />
            {/* the lime band across the eyes, cut in pixel steps */}
            <span
              aria-hidden="true"
              className="absolute left-[36%] top-[28%] h-[5%] w-[29%] bg-[var(--lime)]"
              style={{ clipPath: "polygon(0 18%, 8% 18%, 8% 0, 74% 0, 74% 12%, 100% 12%, 100% 70%, 92% 70%, 92% 100%, 22% 100%, 22% 84%, 0 84%)" }}
            />
          </div>
        </div>

        {/* headline */}
        <div className="wrap relative z-20 mt-auto pt-[52vw] md:absolute md:inset-x-0 md:top-[58%] md:mt-0 md:pt-0">
          <h1 className="display text-[10vw] leading-[0.86] tracking-[-0.045em] md:text-[min(5.4vw,78px)]">
            <span className="sr-only">Yousaf Zahid, full stack developer. </span>
            {head.map((l, i) => (
              <span key={i} className={`line-mask ${l.indent}`}>
                <span className={`line-in ${l.lime ? "lime" : ""}`} style={{ ["--d" as string]: `${350 + i * 110}ms` }}>
                  {l.text}
                  {l.lime && <span className="caret" aria-hidden="true" />}
                </span>
              </span>
            ))}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-9 md:grid md:grid-cols-[calc(26.5vw_-_var(--gutter))_auto] md:gap-0 min-[1400px]:grid-cols-[291px_auto]">
            <span className="rise-in text-[15px] md:text-[17px]" style={{ ["--d" as string]: "800ms" }}>
              <span className="lime">©</span> 2024 to now
            </span>
            <div className="rise-in flex flex-wrap gap-3" style={{ ["--d" as string]: "850ms" }}>
              <Btn href="#contact">Let&apos;s talk</Btn>
              <Btn href={contact.cv} download>
                CV
              </Btn>
            </div>
          </div>
        </div>

        {/* right rail card */}
        <div className="relative z-20 mt-10 px-[var(--gutter)] pb-10 md:absolute md:left-[74.5%] md:right-0 md:top-[58.5%] md:mt-0 md:pb-0 md:pl-0">
          <div className="rise-in" style={{ ["--d" as string]: "950ms" }}>
            <HeroCarousel />
          </div>
        </div>
      </div>

      {/* clients and teams, a slow ticker on the hero's base */}
      <div className="relative z-20 overflow-hidden border-y border-white/10 bg-[rgba(13,13,13,0.85)] py-4" aria-label="Clients and teams">
        <div className="marquee flex w-max items-center">
          {[0, 1].map((dup) => (
            <ul key={dup} className="flex shrink-0 items-center gap-10 pr-10 md:gap-16 md:pr-16" aria-hidden={dup === 1}>
              <li className="mono shrink-0 text-[13px] text-[var(--muted)]">Clients and teams</li>
              {[...clients, ...clients].map((c, i) => (
                <li key={`${c}-${i}`} className="flex shrink-0 items-center gap-10 md:gap-16">
                  <span className="display text-[22px] text-white/85 md:text-[26px]">{c}</span>
                  <span className="h-2 w-2 bg-[var(--lime)]" aria-hidden="true" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
