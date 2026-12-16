"use client";

import { useEffect, useState } from "react";

// Yousaf's local time in Lahore, ticking each minute. Renders a stable placeholder on the server.
function now() {
  const d = new Date();
  const t = d.toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" });
  const day = d.toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", weekday: "long" });
  const date = d.toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "2-digit", month: "short", year: "numeric" });
  return { t, day, date };
}

export default function LocalTime({ variant = "stack" }: { variant?: "stack" | "inline" }) {
  const [v, setV] = useState<{ t: string; day: string; date: string } | null>(null);
  useEffect(() => {
    setV(now());
    const id = setInterval(() => setV(now()), 30_000);
    return () => clearInterval(id);
  }, []);
  if (variant === "inline") return <span suppressHydrationWarning>{v ? `${v.t} PKT` : "UTC+5"}</span>;
  return (
    <span className="block" suppressHydrationWarning>
      <span className="lime block">{v ? v.day : "Lahore"}</span>
      <span className="block">{v ? `${v.t}, ${v.date}` : "UTC+5, Pakistan"}</span>
    </span>
  );
}
