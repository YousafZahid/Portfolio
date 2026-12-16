import Image from "next/image";
import { heroStats, story, toolbox } from "../content";
import { projects } from "../data/projects";

// Every real screen in the repo, main shots first, laid on the tilted wall.
function wallShots() {
  const mains = projects.filter((p) => p.image).map((p) => ({ src: p.image!, title: p.title }));
  const extra = projects
    .filter((p) => p.image && (p.galleryCount ?? 0) > 0)
    .flatMap((p) => Array.from({ length: Math.min(p.galleryCount!, 2) }, (_, i) => ({ src: p.image!.replace("main.png", `${i + 1}.png`), title: p.title })));
  const all = [...mains, ...extra];
  const cols: { src: string; title: string }[][] = [[], [], [], [], []];
  all.slice(0, 25).forEach((s, i) => cols[i % 5].push(s));
  return cols;
}

const worked = heroStats.find((s) => s.label.startsWith("Products worked"));

export default function Story() {
  const cols = wallShots();
  return (
    <section id="story" className="scroll-mt-20">
      {/* the wall */}
      <div className="relative overflow-hidden border-y border-[var(--line)]">
        <div className="iso-stage h-[520px] md:h-[640px]" aria-hidden="true">
          <div className="iso-plane">
            {cols.map((c, ci) => (
              <div key={ci} className="iso-col">
                {c.map((s) => (
                  <div key={s.src} className="iso-card">
                    <Image src={s.src} alt="" fill sizes="320px" loading="eager" className="object-cover object-left-top" />
                  </div>
                ))}
              </div>
            ))}
          </div>
          {/* the wall fades into the page on the text side */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#111111_0%,rgba(17,17,17,0.92)_30%,rgba(17,17,17,0.2)_62%,rgba(17,17,17,0)_80%)] max-md:bg-[linear-gradient(180deg,#111111_0%,rgba(17,17,17,0.85)_38%,rgba(17,17,17,0.1)_75%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(0deg,#111111,transparent)]" />
        </div>
        <div className="absolute inset-0">
          <div className="wrap flex h-full flex-col justify-start pt-14 md:justify-center md:pt-0">
            <span className="path">story</span>
            <h2 data-reveal="head" className="h-sec mt-5 max-w-[440px] !text-[clamp(30px,3.4vw,46px)]">
              <span className="hl">{worked?.value ?? "15+"}</span> products worked on, from an internship to leading them.
            </h2>
            <p className="kicker mt-6">Yousaf Zahid · 2021 to now</p>
          </div>
        </div>
      </div>

      {/* career, as a log */}
      <div className="wrap py-20 md:py-24">
        <div className="panel overflow-hidden rounded-[14px]">
          <div className="flex h-[42px] items-center justify-between border-b border-[var(--line)] bg-[var(--bg-2)] px-4">
            <span className="flex items-center gap-3">
              <span className="win-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="kicker">career · latest first</span>
            </span>
            <span className="kicker hidden sm:inline">{story.length} entries</span>
          </div>
          <ol>
            {story.map((r, i) => (
              <li key={r.title} data-reveal="log" style={{ ["--r" as string]: 2 }} className="grid gap-x-6 gap-y-4 border-t border-[var(--line)] p-5 first:border-t-0 md:grid-cols-12 md:p-7">
                <div className="md:col-span-3">
                  <span className={`chip ${i === 0 ? "chip-warn" : "chip-line"}`}>{r.when}</span>
                  <h3 className="h-card mt-3 text-[18px]">{r.title}</h3>
                </div>
                <p className="max-w-[60ch] text-[15px] leading-relaxed text-[var(--text-2)] md:col-span-5">{r.text}</p>
                <div className="md:col-span-4 md:justify-self-end">
                  {r.thumb ? (
                    <div className="win w-full max-w-[300px]">
                      <div className="win-bar !h-[26px] !grid-cols-[48px_1fr_48px]">
                        <span className="win-dots scale-90" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span />
                        <span />
                      </div>
                      <div className="relative aspect-[16/9]">
                        <Image src={r.thumb} alt="" fill sizes="300px" className="object-cover object-left-top" />
                      </div>
                    </div>
                  ) : (
                    <div className="win w-full max-w-[300px]">
                      <div className="flex aspect-[16/10] flex-col justify-end bg-[var(--panel)] p-4">
                        <span className="kicker">
                          <span className="hl">$</span> {r.poster?.toLowerCase()}
                          <span className="caret ml-1" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* toolbox: one card per group, three over four so the grid has no holes */}
      <div id="toolbox" className="wrap scroll-mt-20 pb-20 md:pb-28">
        <div className="mb-10 grid gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <span className="path">toolbox</span>
            <h2 data-reveal="head" className="h-sec mt-5">What I ship with.</h2>
          </div>
          <p className="kicker md:col-span-4 md:text-right">{toolbox.reduce((n, g) => n + g.items.length, 0)} tools across {toolbox.length} groups</p>
        </div>
        <div className="grid gap-3 md:grid-cols-12 md:gap-4">
          {toolbox.map((g, i) => (
            <div
              key={g.group}
              data-reveal="rise"
              style={{ ["--r" as string]: (i % 4) * 3 }}
              className={`lift panel flex flex-col rounded-[14px] p-5 md:p-6 ${i < 3 ? "md:col-span-4" : "md:col-span-3"}`}
            >
              <div className="flex items-center justify-between">
                <span className="mono text-[13px]">
                  <span className="hl">./</span>
                  {g.group.toLowerCase()}
                </span>
                <span className="kicker">{String(g.items.length).padStart(2, "0")}</span>
              </div>
              <ul data-reveal="chips" className="mt-6 flex flex-wrap gap-2">
                {g.items.map((it, k) => (
                  <li key={it} style={{ ["--i" as string]: k }} className="rounded-[6px] border border-[var(--line-2)] bg-[var(--bg)] px-2.5 py-1 text-[13px] text-[var(--text-2)]">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
