import Image from "next/image";
import ProjectPlaceholder, { type PlaceholderKind } from "./ProjectPlaceholder";

// Every product is a website, so every picture of one sits in a browser window with its own address.
export default function BrowserWindow({
  src,
  placeholder,
  url,
  alt,
  sizes,
  priority = false,
  className = "",
  ratio = "aspect-[16/10]",
}: {
  src?: string;
  placeholder?: PlaceholderKind;
  url: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  ratio?: string;
}) {
  return (
    <div className={`win ${className}`}>
      <div className="win-bar" aria-hidden="true">
        <span className="win-dot" />
        <span className="win-dot" />
        <span className="win-dot" />
        <span className="win-url">{url}</span>
      </div>
      <div className={`relative ${ratio} bg-[#eef0fb]`}>
        {src ? (
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-left-top" />
        ) : placeholder ? (
          <ProjectPlaceholder kind={placeholder} />
        ) : null}
      </div>
    </div>
  );
}

/** The address shown in a window's bar: the live domain when there is one, otherwise a plain label. */
export function addressFor(url: string | null | undefined, fallback: string) {
  if (url) return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  return fallback;
}
