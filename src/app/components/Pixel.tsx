import type { PixelWord } from "./pixelWords";

// A pixel wordmark drawn as SVG runs. Behind the crisp letters sits a ghost of the same pixels smeared sideways,
// the reference's motion-blurred lettering, painted once (a static filter, nothing animates it).
export default function Pixel({
  word,
  id,
  className,
  ghost = true,
  label,
}: {
  word: PixelWord;
  id: string;
  className?: string;
  ghost?: boolean;
  label?: string;
}) {
  const pad = ghost ? 6 : 0;
  const runs = (list: number[][], fill: string) =>
    list.map(([x, y, w], i) => <rect key={i} x={x + pad} y={y} width={w} height={1} fill={fill} />);
  return (
    <svg
      viewBox={`0 0 ${word.w + pad * 2} ${word.h}`}
      className={className}
      shapeRendering="crispEdges"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      preserveAspectRatio="xMinYMid meet"
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2={word.w} y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8d8d8d" />
          <stop offset="0.18" stopColor="#f4f4f4" />
          <stop offset="0.34" stopColor="#bdbdbd" />
          <stop offset="0.6" stopColor="#ffffff" />
          <stop offset="0.8" stopColor="#a9a9a9" />
          <stop offset="1" stopColor="#5f5f5f" />
        </linearGradient>
        {ghost && (
          <filter id={`${id}-b`} x="-10%" y="-20%" width="120%" height="140%">
            <feGaussianBlur stdDeviation="2.6 0.15" />
          </filter>
        )}
      </defs>
      {ghost && (
        <g filter={`url(#${id}-b)`} opacity="0.55" transform="translate(-2.5 0)">
          {runs(word.white, "#cfcfcf")}
          {runs(word.lime, "#daff00")}
        </g>
      )}
      <g>{runs(word.white, `url(#${id}-g)`)}</g>
      <g>{runs(word.lime, "#daff00")}</g>
    </svg>
  );
}
