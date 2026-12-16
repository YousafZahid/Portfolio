// Small pixel icons in the wordmark's language, standing in for the reference's 3D lime icons.
// "#" is lime, "o" is white, "." is empty. 11 x 11 cells.
const icons = {
  market: [
    "...........",
    ".#########.",
    "#.#.#.#.#.#",
    "###########",
    ".o.......o.",
    ".o.ooo...o.",
    ".o.o.o.#.o.",
    ".o.o.o.#.o.",
    ".o.o.o...o.",
    ".ooooooooo.",
    "...........",
  ],
  saas: [
    "...........",
    "ooooooooooo",
    "o#.#.#....o",
    "ooooooooooo",
    "o.........o",
    "o.##.ooo..o",
    "o.##......o",
    "o.##.oooo.o",
    "o.........o",
    "ooooooooooo",
    "...........",
  ],
  ai: [
    ".....#.....",
    ".....#.....",
    "....###....",
    "..#######..",
    "###########",
    "..#######..",
    "....###..o.",
    ".....#..ooo",
    ".....#...o.",
    "..o........",
    ".ooo.......",
  ],
  takeover: [
    "...........",
    "..oooo.....",
    ".o....o....",
    ".o.##.o....",
    ".o.##.o....",
    ".o....o....",
    "..oooo#####",
    "......#.#.#",
    "......#.#..",
    "...........",
    "...........",
  ],
};

export type IconName = keyof typeof icons;

export default function PixelIcon({ name, className = "" }: { name: IconName; className?: string }) {
  const rows = icons[name];
  return (
    <svg viewBox="0 0 11 11" className={className} shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((r, y) =>
        r.split("").map((c, x) =>
          c === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={c === "#" ? "#daff00" : "#f2f2f2"} />,
        ),
      )}
    </svg>
  );
}
