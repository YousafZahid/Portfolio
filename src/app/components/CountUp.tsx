"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

// Counts up to a figure the first time it scrolls into view. The final text renders on the server, so the number is
// there without script. The count writes straight to the text node: no React render per frame.
export function CountUp({ to, decimals = 0, suffix = "", className }: { to: number; decimals?: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!inView || reduced || !el) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = `${v.toFixed(decimals)}${suffix}`),
      onComplete: () => (el.textContent = `${to.toFixed(decimals)}${suffix}`),
    });
    return () => {
      controls.stop();
      el.textContent = `${to.toFixed(decimals)}${suffix}`;
    };
  }, [inView, reduced, to, decimals, suffix]);

  return (
    <span ref={ref} className={className}>
      {to.toFixed(decimals)}
      {suffix}
    </span>
  );
}
