"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type FeedItem = {
  slug: string;
  title: string;
  line: string;
  role: string;
  host: string | null;
  image?: string;
};

const CYCLE = 3400;

// The hero's panel: his real products as a running feed. The live row shows its own screen in the window above it;
// it moves on by itself while the panel is on screen, waits while the pointer is over it, and stays on the first
// product for reduced motion.
export default function ShipFeed({ items, more }: { items: FeedItem[]; more: string }) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    const el = ref.current;
    const io = el ? new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 }) : null;
    if (el && io) io.observe(el);
    return () => {
      mq.removeEventListener("change", onChange);
      io?.disconnect();
    };
  }, []);

  const running = visible && !hover && !reduced;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % items.length), CYCLE);
    return () => clearTimeout(t);
  }, [running, active, items.length]);

  const cur = items[active];

  return (
    <div
      ref={ref}
      className="panel overflow-hidden rounded-[14px] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <div className="flex h-[42px] items-center justify-between border-b border-[var(--line)] bg-[var(--bg-2)] px-4">
        <span className="flex items-center gap-3">
          <span className="win-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="kicker">ship-feed · products I built</span>
        </span>
        <span className="kicker flex items-center gap-2">
          <span className="pulse h-[6px] w-[6px] rounded-full bg-[var(--ok)]" />
          live
        </span>
      </div>

      {/* the live product's own screen */}
      <div className="p-3 pb-0">
        <div className="win">
          <div className="win-bar !h-[30px]">
            <span className="win-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span key={cur.slug} className="win-url feed-url" aria-live="off">{cur.host}</span>
            <span />
          </div>
          <div key={active} className="feed-swap relative aspect-[16/9] overflow-hidden bg-[var(--panel)]">
            {items.map((it, i) =>
              it.image ? (
                <Image
                  key={it.slug}
                  src={it.image}
                  alt={i === active ? `${it.title} screenshot` : ""}
                  fill
                  sizes="(min-width: 1024px) 540px, 100vw"
                  loading="eager"
                  priority={i === 0}
                  className="feed-img object-cover object-left-top transition-[opacity,transform] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ opacity: i === active ? 1 : 0, transform: i === active ? "translate3d(0,0,0) scale(1)" : "translate3d(0,0,0) scale(1.04)" }}
                />
              ) : null
            )}
          </div>
        </div>
      </div>

      <ul className="mt-3">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <li key={it.slug} className="feed-row relative border-t border-[var(--line)]" style={{ ["--i" as string]: i }}>
              <Link
                href={`/projects/${it.slug}`}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`grid grid-cols-[34px_1fr_auto] items-center gap-3 px-4 py-[11px] transition-colors duration-300 ${on ? "bg-[var(--panel-2)]" : "hover:bg-[var(--panel-2)]"}`}
              >
                <span className={`mono text-[11.5px] ${on ? "text-[var(--yellow)]" : "text-[var(--muted-2)]"}`}>0{i + 1}</span>
                <span className="min-w-0">
                  <span className="block truncate text-[14px] font-medium">{it.title}</span>
                  <span className="mono block truncate text-[11.5px] text-[var(--muted)]">{it.line}</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="chip-line chip hidden sm:inline-flex">{it.role}</span>
                  <span className={`chip chip-state ${on ? "chip-warn" : ""}`}>{on ? "on screen" : "live"}</span>
                </span>
              </Link>
              {on && (
                <span
                  key={`${active}-${running}`}
                  className={`feed-bar ${running ? "on" : ""} absolute inset-x-0 bottom-0 h-[2px] bg-[var(--yellow)]`}
                  style={{ ["--t" as string]: `${CYCLE}ms` }}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ul>

      <p className="border-t border-[var(--line)] px-4 py-3 text-[12.5px] text-[var(--muted)]">
        {more}
        <span className="caret ml-1" aria-hidden="true" />
      </p>
    </div>
  );
}
