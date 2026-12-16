import { Fragment } from "react";

// A line set word by word; each word rises as its heading crosses the viewport (globals.css, data-reveal="words").
// offset continues the stagger across spans.
export function Words({ text, className, offset = 0 }: { text: string; className?: string; offset?: number }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span style={{ ["--w" as string]: offset + i }}>{word}</span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </span>
  );
}
