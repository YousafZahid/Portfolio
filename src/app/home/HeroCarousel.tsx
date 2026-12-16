"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const items = [
  { slug: "hullawave", title: "HullaWave", src: "/projects/hullawave/main.png" },
  { slug: "kahlo", title: "Kahlo", src: "/projects/kahlo/main.png" },
  { slug: "8x-scout", title: "8x Scout", src: "/projects/8x-scout/main.png" },
  { slug: "sync", title: "Sync", src: "/projects/sync/main.png" },
];

// The reference's small card with arrows: his four latest products, moved by hand (nothing auto-advances).
export default function HeroCarousel() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + items.length) % items.length);
  const it = items[i];
  return (
    <div>
      <div className="flex items-end justify-between">
        <p className="mono text-[13px] md:text-[15px] leading-[1.4]">
          <span className="block">Latest work</span>
          <span className="lime">{it.title}</span>{" "}
          <span className="text-white">
            ({String(i + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")})
          </span>
        </p>
        <div className="flex gap-1">
          <button type="button" onClick={() => go(-1)} className="grid h-9 w-9 place-items-center text-white/70 hover:text-white" aria-label="Previous project">
            <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true">
              <path d="M6.5 1.5 3 5l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
          <button type="button" onClick={() => go(1)} className="grid h-9 w-9 place-items-center text-[var(--lime)] hover:text-white" aria-label="Next project">
            <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true">
              <path d="M3.5 1.5 7 5 3.5 8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
      </div>
      <Link href={`/projects/${it.slug}`} className="group mt-3 block" aria-label={`${it.title} case study`}>
        <div className="shot relative aspect-[16/10.2] w-full">
          {items.map((x, k) => (
            <div key={x.slug} className="absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ opacity: k === i ? 1 : 0, transform: k === i ? "scale(1)" : "scale(1.04)" }}>
              <Image src={x.src} alt={`${x.title} screenshot`} fill sizes="340px" className="bw object-cover object-center" priority={k === 0} loading="eager" />
              <Image src={x.src} alt="" aria-hidden="true" fill sizes="340px" loading="eager" className="co object-cover object-center" />
            </div>
          ))}
        </div>
      </Link>
    </div>
  );
}
