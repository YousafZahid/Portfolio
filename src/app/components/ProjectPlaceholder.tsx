// Drawn in code for products that have no screenshot in the repo yet.
// It shows what the product does (clips cut from a stream, scenes with narration), not a fake UI.

const peaks = [3, 4, 3, 5, 4, 6, 5, 9, 14, 11, 6, 4, 3, 4, 5, 4, 3, 5, 7, 12, 16, 13, 8, 5, 4, 3, 4, 3, 5, 4, 6, 10, 15, 12, 7, 4, 3, 4, 3, 4];
const clipRanges = [
  [7, 11],
  [19, 23],
  [31, 35],
];

function Clips() {
  const w = 640;
  const barW = w / peaks.length;
  return (
    <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="ph-clips-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1a1024" />
          <stop offset="1" stopColor="#0b0a10" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#ph-clips-bg)" />
      {/* three vertical clips lifted out of the stream */}
      {clipRanges.map(([a], i) => {
        const x = 150 + i * 120;
        return (
          <g key={i}>
            <rect x={x} y={42} width={92} height={164} rx={12} fill="#ffffff" fillOpacity={0.05} stroke="#e879f9" strokeOpacity={0.55} />
            <rect x={x + 10} y={176} width={44} height={6} rx={3} fill="#ffffff" fillOpacity={0.35} />
            <rect x={x + 10} y={188} width={64} height={6} rx={3} fill="#ffffff" fillOpacity={0.18} />
            <path d={`M${x + 46} ${206} L${(a + 2) * barW} ${262}`} stroke="#e879f9" strokeOpacity={0.35} strokeDasharray="3 4" />
          </g>
        );
      })}
      {/* chat activity along the stream timeline */}
      {peaks.map((h, i) => {
        const inClip = clipRanges.some(([a, b]) => i >= a && i <= b);
        const bh = h * 5;
        return (
          <rect
            key={i}
            x={i * barW + 3}
            y={340 - bh}
            width={barW - 6}
            height={bh}
            rx={2}
            fill={inClip ? "#e879f9" : "#ffffff"}
            fillOpacity={inClip ? 0.85 : 0.16}
          />
        );
      })}
      <rect x={0} y={348} width={640} height={2} fill="#ffffff" fillOpacity={0.12} />
    </svg>
  );
}

function Storyboard() {
  const wave = Array.from({ length: 64 }, (_, i) => 4 + Math.abs(Math.sin(i * 0.55) * 14 + Math.sin(i * 1.7) * 6));
  return (
    <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="ph-story-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#221509" />
          <stop offset="1" stopColor="#0c0a09" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#ph-story-bg)" />
      {/* the idea, as a line of text */}
      <rect x={60} y={52} width={300} height={10} rx={5} fill="#ffffff" fillOpacity={0.4} />
      <rect x={60} y={72} width={200} height={10} rx={5} fill="#ffffff" fillOpacity={0.2} />
      {/* scenes */}
      {[0, 1, 2, 3].map((i) => {
        const x = 60 + i * 134;
        return (
          <g key={i}>
            <rect x={x} y={118} width={118} height={130} rx={10} fill="#ffffff" fillOpacity={0.05} stroke="#fbbf24" strokeOpacity={0.45} />
            <circle cx={x + 40 + (i % 2) * 30} cy={168} r={18 + i * 3} fill="#fbbf24" fillOpacity={0.18 + i * 0.08} />
            <path d={`M${x + 12} ${232} Q${x + 59} ${200 - i * 6} ${x + 106} ${232}`} stroke="#fbbf24" strokeOpacity={0.6} fill="none" strokeWidth={2} />
          </g>
        );
      })}
      {/* narration */}
      {wave.map((h, i) => (
        <rect key={i} x={60 + i * 8.2} y={320 - h} width={4} height={h * 2} rx={2} fill={i % 16 < 8 ? "#fbbf24" : "#fb7185"} fillOpacity={0.7} />
      ))}
    </svg>
  );
}

export default function ProjectPlaceholder({ kind }: { kind: "clips" | "storyboard" }) {
  return kind === "clips" ? <Clips /> : <Storyboard />;
}
