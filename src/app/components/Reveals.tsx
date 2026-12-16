"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Sets off each [data-reveal] element once, the first time it comes into view, by marking it data-in. The motion
// itself is CSS transitions on transform and opacity (globals.css). New elements (a filtered archive, a new page) are
// picked up as they appear. Without script nothing is hidden (the hiding rules need .js on html).
export default function Reveals() {
  const path = usePathname();

  useEffect(() => {
    const show = (el: Element) => el.setAttribute("data-in", "");
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach(show);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    const scan = () => document.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => io.observe(el));
    scan();
    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [path]);

  return null;
}
