import Image from "next/image";
import PixelIcon, { type IconName } from "../components/PixelIcon";
import Wordmark from "../components/Wordmark";
import { Btn, Lines, Shot } from "../components/ui";
import { contact, services } from "../content";

// Each service opens to show a product where he did exactly that.
const extras: { icon: IconName; shot: string; proof: string }[] = [
  { icon: "market", shot: "/projects/deelmap/main.png", proof: "Deelmap" },
  { icon: "saas", shot: "/projects/sync/main.png", proof: "Sync" },
  { icon: "ai", shot: "/projects/transword/main.png", proof: "TransWord" },
  { icon: "takeover", shot: "/projects/kahlo/main.png", proof: "Kahlo" },
];

// The reference's grey stage: rails at 2.8%, 40.5%, 59.4%, 78.3% and 97.2%.
const rails = ["left-[2.8%]", "left-[40.5%]", "left-[59.4%]", "left-[78.3%]", "left-[97.2%]"];

export default function WorkWithMe() {
  return (
    <section className="field-grey relative overflow-hidden" aria-labelledby="wwm">
      <div className="frame relative">
        {rails.map((r, i) => (
          <span key={r} aria-hidden="true" className={`absolute top-0 bottom-0 w-px bg-white/[0.12] ${r} ${i > 0 && i < 4 ? "hidden md:block" : ""}`} />
        ))}

        <div className="wrap relative pt-24 md:pt-36">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <Lines
                id="wwm"
                className="text-[10.5vw] md:text-[48px] tracking-[-0.045em]"
                lines={[{ text: "Work" }, { text: <span className="lime">with me.</span>, indent: "pl-[9%]" }]}
              />
              <div className="mt-8 flex flex-wrap items-center gap-x-12 gap-y-4" data-reveal="rise">
                <span className="mono text-[15px] md:text-[17px]">
                  <span className="lime">©</span> Full-time or freelance
                </span>
                <Btn href="#contact">Let&apos;s talk</Btn>
              </div>
            </div>
            <p className="mono text-[13px] md:text-[16px] leading-[1.55] text-white/90 md:col-span-4 md:text-right" data-reveal="rise" style={{ ["--r" as string]: 6 }}>
              Hand me a product, new or already running. I learn the codebase, fix what gets in users&apos; way, and keep
              shipping with the numbers in view.
            </p>
          </div>
        </div>

        <div className="relative mt-16 grid md:mt-24 md:grid-cols-[40.5%_1fr] md:px-[var(--gutter)]">
          {/* left: the portrait slot again, cut into grid cells, with the wordmark on it */}
          <div className="relative hidden min-h-[640px] overflow-hidden md:block">
            <div className="absolute inset-y-0 left-[-10%] right-[-10%] [mask-image:linear-gradient(90deg,transparent,#000_25%,#000_75%,transparent),linear-gradient(180deg,#000_70%,transparent)] [mask-composite:intersect]">
              <Image src="/portrait.jpg" alt="" fill sizes="45vw" className="object-cover object-top grayscale opacity-60" />
            </div>
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-4 pl-[6.9%]">
              {Array.from({ length: 12 }).map((_, k) => (
                <span key={k} className="border-b border-l border-white/[0.12]" />
              ))}
            </div>
            <div className="absolute left-[6.9%] right-0 top-[44%] flex justify-center text-[30px]">
              <Wordmark />
            </div>
            <div className="mono absolute bottom-10 left-[11%] flex origin-bottom-left -rotate-90 translate-x-[1.4em] items-center gap-3 text-[17px] whitespace-nowrap">
              <span className="lime">©</span>
              <span className="h-px w-8 bg-white/60" />
              <span>2024 to now</span>
            </div>
            <p className="mono absolute bottom-12 left-[42%] text-[13px] leading-[1.5] text-white/80">
              Open to full-time roles
              <br />
              and freelance projects.
            </p>
          </div>

          {/* right: the accordion */}
          <div className="wrap md:px-0">
            <div className="flex flex-col gap-3 md:gap-4">
              {services.map((s, i) => {
                const x = extras[i];
                return (
                  <details key={s.title} name="services" open={i === 0} className="group/acc cut bg-white/[0.09] backdrop-blur-0" data-reveal="rise" style={{ ["--r" as string]: i * 4 }}>
                    <summary className="flex items-center gap-5 px-5 py-5 md:gap-8 md:px-10 md:py-6">
                      <PixelIcon name={x.icon} className="h-11 w-11 shrink-0 drop-shadow-[0_6px_10px_rgba(0,0,0,0.5)] md:h-14 md:w-14" />
                      <span className="display flex-1 text-[24px] md:text-[26px] leading-[0.95] tracking-[-0.03em] md:pl-[12%]">{s.title}</span>
                      <span className="acc-btn grid h-11 w-11 shrink-0 place-items-center bg-white/20 text-white md:h-14 md:w-14">
                        <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true">
                          <path d="M2 8h12" stroke="currentColor" strokeWidth="1.6" />
                          <path className="v" d="M8 2v12" stroke="currentColor" strokeWidth="1.6" />
                        </svg>
                      </span>
                    </summary>
                    <div className="acc-body grid gap-5 px-5 pb-6 md:grid-cols-[1fr_auto] md:items-end md:px-10 md:pb-8 md:pl-[calc(56px+2.5rem+12%)]">
                      <div>
                        <p className="display text-[22px] md:text-[22px] text-[var(--lime)]">{s.title}</p>
                        <p className="mono mt-3 max-w-[380px] text-[13px] md:text-[13px] leading-[1.55] text-white/85">{s.text}</p>
                      </div>
                      <div>
                        <Shot src={x.shot} alt={`${x.proof} screenshot`} sizes="180px" className="cut-sm aspect-[16/10.5] w-[180px] rounded-[2px]" />
                        <p className="mono mt-2 text-[12px] text-white/60">Done on {x.proof}</p>
                      </div>
                    </div>
                  </details>
                );
              })}
            </div>
            <div className="mt-10 flex flex-wrap gap-3 pb-24 md:pb-36">
              <Btn href="#contact" lime>
                Start a conversation
              </Btn>
              <Btn href={contact.cv} download>
                Download CV
              </Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
