import Image from "next/image";
import { projects, type Project } from "../data/projects";
import ProjectPlaceholder, { type PlaceholderKind } from "./ProjectPlaceholder";

export function host(url: string | null | undefined) {
  if (!url) return null;
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export function findProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** A product in its real form: a website in a browser window, with its own address in the bar. */
export function Win({
  url,
  label,
  image,
  placeholder,
  alt,
  sizes = "100vw",
  priority = false,
  aspect = "aspect-[16/10]",
  className = "",
  reveal = true,
}: {
  url?: string | null;
  label?: string;
  image?: string;
  placeholder?: PlaceholderKind;
  alt: string;
  sizes?: string;
  priority?: boolean;
  aspect?: string;
  className?: string;
  reveal?: boolean;
}) {
  const h = host(url);
  return (
    <div className={`win ${className}`} {...(reveal ? { "data-reveal": "win" } : {})}>
      <div className="win-bar">
        <span className="win-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={`win-url ${h ? "" : "off"}`}>{h ?? label ?? "internal"}</span>
        <span />
      </div>
      <div className={`relative overflow-hidden bg-[var(--panel)] ${aspect}`}>
        {image ? (
          <Image src={image} alt={alt} fill sizes={sizes} priority={priority} className="win-img object-cover object-left-top" />
        ) : placeholder ? (
          <div className="win-img absolute inset-0">
            <ProjectPlaceholder kind={placeholder} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** A product with no screenshot: a terminal card with its name, so grids keep no holes. */
export function TermCard({ title, category, aspect = "aspect-[16/10]" }: { title: string; category: string; aspect?: string }) {
  return (
    <div className="win">
      <div className="win-bar">
        <span className="win-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="win-url off">internal</span>
        <span />
      </div>
      <div className={`panel relative flex flex-col justify-between !border-0 p-5 md:p-7 ${aspect}`}>
        <span className="kicker">
          <span className="hl">$</span> open {title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}
        </span>
        <div>
          <span className="kicker block">{category}</span>
          <span className="h-card mt-2 block text-[30px] md:text-[40px] leading-[1]">{title}</span>
        </div>
      </div>
    </div>
  );
}
