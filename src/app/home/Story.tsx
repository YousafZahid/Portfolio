import Image from "next/image";
import { story, toolbox } from "../content";

export default function Story() {
  return (
    <section id="story" className="wrap scroll-mt-20 pb-24 md:pb-36">
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[var(--line-strong)] pt-5">
        <h2 data-reveal="big" className="display text-[22vw] md:text-[12vw] xl:text-[172px]">My story</h2>
        <span className="tag md:pb-4">(2021 to now)</span>
      </div>

      <ol className="mt-10 md:mt-14">
        {story.map((r, i) => (
          <li key={r.title} data-reveal="slide" className="grid grid-cols-[56px_1fr] md:grid-cols-12 gap-x-4 gap-y-3 border-t border-[var(--line)] py-6 md:py-8">
            <span className="display text-[44px] md:text-[64px] leading-[0.85] md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
            <div className="md:col-span-3">
              <h3 className="text-[16px] font-semibold">{r.title}</h3>
              <p className="mt-1 text-[12px] text-[var(--muted-2)]">{r.when}</p>
            </div>
            <p className="col-start-2 md:col-start-auto md:col-span-5 text-[14px] leading-relaxed text-[var(--muted)]">{r.text}</p>
            <div className="col-start-2 md:col-start-auto md:col-span-3 md:justify-self-end">
              <div className="relative aspect-[16/10] w-[200px] md:w-[240px] overflow-hidden rounded-[3px]">
                {r.thumb ? (
                  <Image src={r.thumb} alt="" fill sizes="240px" className="object-cover object-left-top" />
                ) : (
                  <div className="ink-field flex h-full w-full items-end p-3">
                    <span className="display text-[28px] leading-[0.9]">{r.poster}</span>
                  </div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>

      {/* toolbox */}
      <div className="mt-24 md:mt-32 border-t border-[var(--line-strong)] pt-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 data-reveal="big" className="display text-[18vw] md:text-[8vw] xl:text-[116px]">Toolbox</h2>
          <span className="tag md:pb-3">(what I ship with)</span>
        </div>
        <dl className="mt-8">
          {toolbox.map((g) => (
            <div key={g.group} className="relative grid gap-2 py-4 md:grid-cols-12 md:items-baseline">
              <span data-reveal="line" className="absolute inset-x-0 top-0 h-px bg-[var(--line)]" />
              <dt className="display text-[28px] md:text-[36px] md:col-span-3">{g.group}</dt>
              <dd className="md:col-span-9 text-[15px] md:text-[17px] leading-relaxed">
                {g.items.map((it, k) => (
                  <span key={it}>
                    <span className="whitespace-nowrap">{it}</span>
                    {k < g.items.length - 1 && (
                      <>
                        {" "}
                        <span className="mx-1 text-[var(--orange)]">/</span>{" "}
                      </>
                    )}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
