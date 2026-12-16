import Image from "next/image";
import { story, toolbox } from "../content";
import { Mark } from "../components/Navbar";

// Story: the reference's menu rows, one per chapter, with the lilac band behind the row you point at and a real
// screen from that time. Toolbox: the reference's two tilted comparison panels, mist and lilac, with the round
// badge where they meet.

const left = toolbox.filter((g) => ["Python", "Frontend", "Data", "Quality"].includes(g.group));
const right = toolbox.filter((g) => !["Python", "Frontend", "Data", "Quality"].includes(g.group));

function Panel({ groups, tone, side }: { groups: typeof toolbox; tone: "mist" | "lilac"; side: "l" | "r" }) {
  return (
    <div
      data-reveal={side === "l" ? "tilt-l" : "tilt-r"}
      className={`${tone === "mist" ? "tile-mist md:[--rot:-1.6deg]" : "tile-lilac"} tilt flex flex-col rounded-[8px] p-5 md:p-8`}
    >
      <span className="label-ink font-semibold">{side === "l" ? "The code" : "What it runs on"}</span>
      <dl className="mt-4 flex flex-1 flex-col">
        {groups.map((g) => (
          <div key={g.group} className="flex flex-1 flex-col justify-center border-t border-[var(--hair-ink)] py-4">
            <dt className="display text-[20px] md:text-[22px] tracking-[-0.02em]">{g.group}</dt>
            <dd className="mt-1.5 text-[14px] md:text-[15px] leading-relaxed text-[var(--ink-muted)]">{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Story() {
  return (
    <section id="story" className="wrap scroll-mt-16 pt-24 md:pt-32">
      <div className="h-row">
        <h2 className="h-sec">My story</h2>
        <span className="label">2021 to now</span>
      </div>
      <div className="frame p-2 md:p-3">
        <ol className="bars">
          {story.map((r, i) => (
            <li
              key={r.title}
              data-first={i === 0 ? "" : undefined}
              tabIndex={0}
              className="bar-row grid grid-cols-[1fr_auto] md:grid-cols-12 items-center gap-x-4 gap-y-2 rounded-[4px] border-t border-[var(--hair)] px-3 py-4 md:px-4 md:py-5 text-[var(--pale)] outline-none"
            >
              <span className="text-[13px] text-[var(--pale-2)] md:col-span-2">{r.when}</span>
              <span className="row-start-1 col-start-2 md:row-auto md:col-start-auto md:col-span-2 md:order-last md:justify-self-end">
                <span className="relative block aspect-[16/10] w-[104px] md:w-[180px] overflow-hidden rounded-[4px] ring-1 ring-white/10">
                  {r.thumb ? (
                    <Image src={r.thumb} alt="" fill sizes="180px" className="object-cover object-left-top" />
                  ) : (
                    <span className="tile flex h-full w-full items-end p-2.5">
                      <span className="display text-[15px] md:text-[18px] leading-[1] tracking-[-0.02em]">{r.poster}</span>
                    </span>
                  )}
                </span>
              </span>
              <h3 className="col-span-2 md:col-span-3 display text-[22px] md:text-[24px] leading-[1.1] tracking-[-0.02em]">{r.title}</h3>
              <p className="col-span-2 md:col-span-5 text-[15px] leading-relaxed">{r.text}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* toolbox */}
      <div className="pt-24 md:pt-32">
        <div className="h-row">
          <h2 className="h-sec">Toolbox</h2>
          <p className="label">What I ship with</p>
        </div>
        <div className="frame relative grid gap-3 p-3 md:grid-cols-2 md:gap-4 md:p-8">
          <Panel groups={left} tone="mist" side="l" />
          <Panel groups={right} tone="lilac" side="r" />
          {/* the badge where the two panels meet */}
          <div className="pointer-events-none absolute left-1/2 top-12 hidden md:flex h-24 w-24 -translate-x-1/2 flex-col items-center justify-center rounded-full bg-[var(--night)] text-center ring-4 ring-[var(--night-2)]">
            <Mark className="h-8 w-8" />
            <span className="mt-1.5 text-[10px] font-medium text-[var(--pale-2)]">{toolbox.length} groups</span>
          </div>
        </div>
      </div>
    </section>
  );
}
