"use client";

import Image from "next/image";
import { useState } from "react";
import { story } from "../content";

function Chevron({ up }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true" className={up ? "rotate-180" : ""}>
      <path d="M3 4l4 3.5L11 4M3 8l4 3.5L11 8" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function Poster({ text, active }: { text: string; active: boolean }) {
  return (
    <div className={`flex h-full w-full items-end p-2 ${active ? "bg-[var(--lime)] text-black" : "bg-[#1c1c1c] text-white/70"}`}>
      <span className="display text-[13px] leading-[0.95]">{text}</span>
    </div>
  );
}

// The reference's testimonial picker, holding his story instead: a column of stops on the left, the chosen one in a
// cut-corner panel on the right. Every stop is a button, so nothing hides behind a hover.
export default function StoryPicker() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => Math.min(story.length - 1, Math.max(0, v + d)));
  const r = story[i];
  return (
    <div className="grid border border-white/10 md:grid-cols-[17%_26%_1fr]">
      {/* arrows and the current stop */}
      <div className="hidden flex-col border-r border-white/10 md:flex">
        <button type="button" onClick={() => go(-1)} disabled={i === 0} className="grid flex-1 place-items-center border-b border-white/10 text-white/80 hover:text-[var(--lime)] disabled:opacity-25" aria-label="Previous stop">
          <Chevron up />
        </button>
        <div className="flex flex-col items-center justify-center gap-1 border-b border-white/10 px-4 py-8 text-center">
          <span className="display text-[22px]"><span className="lime">/</span> {r.title.split(",")[0]}</span>
          <span className="mono text-[13px] text-[var(--muted)]">{r.when}</span>
        </div>
        <button type="button" onClick={() => go(1)} disabled={i === story.length - 1} className="grid flex-1 place-items-center text-white/80 hover:text-[var(--lime)] disabled:opacity-25" aria-label="Next stop">
          <Chevron />
        </button>
      </div>

      {/* the column of stops: every tile keeps its size; the chosen one scales up and takes colour (opacity fades only) */}
      <ol className="flex gap-3 overflow-x-auto border-b border-white/10 p-4 [scrollbar-width:none] md:flex-col md:items-center md:justify-center md:gap-3 md:overflow-visible md:border-b-0 md:border-r md:py-8" aria-label="Story stops">
        {story.map((s, k) => {
          const active = k === i;
          return (
            <li key={s.title} className="shrink-0">
              <button
                type="button"
                onClick={() => setI(k)}
                aria-pressed={active}
                aria-label={`${s.title}, ${s.when}`}
                className={`relative block h-[64px] w-[100px] overflow-hidden transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:h-[72px] md:w-[116px] ${active ? "scale-[1.12] opacity-100 shadow-[0_0_0_2px_#daff00]" : "scale-100 opacity-50 hover:opacity-90"}`}
              >
                {s.thumb ? (
                  <>
                    <Image src={s.thumb} alt="" fill sizes="130px" loading="eager" className="object-cover object-left-top grayscale" />
                    <Image src={s.thumb} alt="" fill sizes="130px" loading="eager" className={`object-cover object-left-top transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`} />
                  </>
                ) : (
                  <Poster text={s.poster ?? s.title} active={active} />
                )}
              </button>
            </li>
          );
        })}
      </ol>

      {/* the panel: every stop is stacked in one grid cell and crossfades, so nothing cuts */}
      <div className="grid p-4 md:p-10">
        {story.map((x, k) => {
          const on = k === i;
          return (
            <div
              key={x.title}
              aria-hidden={!on}
              className={`panel cut relative col-start-1 row-start-1 grid gap-6 p-6 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:grid-cols-[auto_1fr] md:gap-10 md:p-10 ${on ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-3"}`}
            >
              <span className="display text-[32px] leading-[0.8] text-[var(--lime)]" aria-hidden="true">
                {String(k + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="display text-[24px] md:text-[32px] leading-[0.95]">{x.title}</h3>
                <p className="mono mt-3 text-[13px] text-[var(--lime)]">{x.when}</p>
                <p className="mt-5 max-w-[65ch] text-[16px] leading-[1.6] text-white/85">{x.text}</p>
                <p className="mono mt-6 text-[13px] text-[var(--muted)]">
                  {String(k + 1).padStart(2, "0")} / {String(story.length).padStart(2, "0")}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
