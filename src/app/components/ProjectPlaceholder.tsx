// Drawn in code for products that have no screenshot in the repo yet.
// Each one shows what the product does, not a fake interface: clips cut from a stream, scenes with narration,
// rows of data collected by workers. Night, pale periwinkle and lilac, like the rest of the site.

const ORANGE = "#c9bdf8";
const PAPER = "#bbc4ee";

const peaks = [3, 4, 3, 5, 4, 6, 5, 9, 14, 11, 6, 4, 3, 4, 5, 4, 3, 5, 7, 12, 16, 13, 8, 5, 4, 3, 4, 3, 5, 4, 6, 10, 15, 12, 7, 4, 3, 4, 3, 4];
const clipRanges = [
  [7, 11],
  [19, 23],
  [31, 35],
];

function Clips() {
  const barW = 640 / peaks.length;
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect width="640" height="400" fill="#131517" />
      {clipRanges.map(([a], i) => {
        const x = 150 + i * 120;
        return (
          <g key={i}>
            <rect x={x} y={40} width={92} height={164} rx={6} fill={i === 1 ? ORANGE : PAPER} fillOpacity={i === 1 ? 1 : 0.08} stroke={PAPER} strokeOpacity={i === 1 ? 0 : 0.3} />
            <rect x={x + 10} y={174} width={44} height={6} rx={3} fill={i === 1 ? "#131517" : PAPER} fillOpacity={0.5} />
            <rect x={x + 10} y={186} width={64} height={6} rx={3} fill={i === 1 ? "#131517" : PAPER} fillOpacity={0.25} />
            <path d={`M${x + 46} 204 L${(a + 2) * barW} 262`} stroke={ORANGE} strokeOpacity={0.6} strokeDasharray="3 4" />
          </g>
        );
      })}
      {peaks.map((h, i) => {
        const inClip = clipRanges.some(([a, b]) => i >= a && i <= b);
        const bh = h * 5;
        return <rect key={i} x={i * barW + 3} y={340 - bh} width={barW - 6} height={bh} rx={1.5} fill={inClip ? ORANGE : PAPER} fillOpacity={inClip ? 1 : 0.18} />;
      })}
      <rect x={0} y={348} width={640} height={2} fill={PAPER} fillOpacity={0.15} />
    </svg>
  );
}

function Storyboard() {
  const wave = Array.from({ length: 64 }, (_, i) => 4 + Math.abs(Math.sin(i * 0.55) * 14 + Math.sin(i * 1.7) * 6));
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect width="640" height="400" fill="#131517" />
      <rect x={60} y={52} width={300} height={10} rx={5} fill={PAPER} fillOpacity={0.55} />
      <rect x={60} y={72} width={200} height={10} rx={5} fill={PAPER} fillOpacity={0.25} />
      {[0, 1, 2, 3].map((i) => {
        const x = 60 + i * 134;
        return (
          <g key={i}>
            <rect x={x} y={118} width={118} height={130} rx={4} fill={i === 2 ? ORANGE : PAPER} fillOpacity={i === 2 ? 1 : 0.07} stroke={PAPER} strokeOpacity={i === 2 ? 0 : 0.28} />
            <circle cx={x + 40 + (i % 2) * 30} cy={168} r={18 + i * 3} fill={i === 2 ? "#131517" : PAPER} fillOpacity={i === 2 ? 0.85 : 0.2 + i * 0.06} />
            <path d={`M${x + 12} 232 Q${x + 59} ${200 - i * 6} ${x + 106} 232`} stroke={i === 2 ? "#131517" : PAPER} strokeOpacity={0.6} fill="none" strokeWidth={2} />
          </g>
        );
      })}
      {wave.map((h, i) => (
        <rect key={i} x={60 + i * 8.2} y={320 - h} width={4} height={h * 2} rx={2} fill={i % 16 < 8 ? ORANGE : PAPER} fillOpacity={i % 16 < 8 ? 0.95 : 0.35} />
      ))}
    </svg>
  );
}

function Data() {
  const cols = 28;
  const rows = 14;
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect width="640" height="400" fill="#131517" />
      {/* parallel workers feeding the table */}
      {[0, 1, 2, 3].map((w) => (
        <g key={w}>
          <rect x={40} y={60 + w * 76} width={92} height={44} rx={4} fill={PAPER} fillOpacity={0.08} stroke={PAPER} strokeOpacity={0.28} />
          <rect x={52} y={76 + w * 76} width={40} height={6} rx={3} fill={PAPER} fillOpacity={0.5} />
          <rect x={52} y={88 + w * 76} width={60} height={5} rx={2.5} fill={PAPER} fillOpacity={0.2} />
          <path d={`M132 ${82 + w * 76} C 170 ${82 + w * 76}, 170 200, 200 200`} stroke={ORANGE} strokeOpacity={0.7} fill="none" strokeDasharray="3 4" />
        </g>
      ))}
      {Array.from({ length: rows * cols }, (_, k) => {
        const r = Math.floor(k / cols);
        const c = k % cols;
        const on = (r * 7 + c * 3) % 11 === 0;
        return <rect key={k} x={210 + c * 14.5} y={64 + r * 20} width={10} height={10} rx={1.5} fill={on ? ORANGE : PAPER} fillOpacity={on ? 1 : 0.1 + ((r + c) % 4) * 0.04} />;
      })}
    </svg>
  );
}

export type PlaceholderKind = "clips" | "storyboard" | "data";

export default function ProjectPlaceholder({ kind }: { kind: PlaceholderKind }) {
  if (kind === "clips") return <Clips />;
  if (kind === "storyboard") return <Storyboard />;
  return <Data />;
}
