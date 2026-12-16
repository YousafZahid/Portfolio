import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" className={className} aria-hidden="true">
      <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

/** The reference's button: a grey slab with a lime arrow square. */
export function Btn({
  href,
  children,
  lime = false,
  download = false,
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  lime?: boolean;
  download?: boolean;
  external?: boolean;
  className?: string;
}) {
  const cls = `btn ${lime ? "btn-lime" : ""} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="sq">
        <Arrow />
      </span>
    </>
  );
  if (download || external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={cls} {...(download ? { download: true } : {})} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** A product screenshot graded into the black-and-white palette; colour fades in on hover. */
export function Shot({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  position = "object-left-top",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  position?: string;
}) {
  return (
    <div className={`shot relative ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`bw object-cover ${position}`} />
      <Image src={src} alt="" aria-hidden="true" fill sizes={sizes} className={`co object-cover ${position}`} />
    </div>
  );
}

/** Small mono label with a lime lead, the reference's "© 2020 to 2026" and "[menu]" voice. */
export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mono text-[12px] leading-[1.45] text-[var(--muted)] ${className}`}>{children}</p>;
}

/** Heading lines that rise out of masks as they scroll in; set `step` on lines to indent them like the reference. */
export function Lines({
  lines,
  className = "",
  as: Tag = "h2",
  id,
}: {
  lines: { text: ReactNode; indent?: string; lime?: boolean }[];
  className?: string;
  as?: "h1" | "h2" | "h3";
  id?: string;
}) {
  return (
    <Tag id={id} data-reveal="lines" className={`display ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className={`line-mask md:whitespace-nowrap ${l.indent ?? ""}`}>
          <span style={{ ["--l" as string]: i }} className={l.lime ? "lime" : ""}>
            {l.text}
          </span>
        </span>
      ))}
    </Tag>
  );
}
