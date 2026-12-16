// "Yousaf Zahid" with the O drawn as the lime stadium, the way the reference sets its name.
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center font-[family-name:var(--font-display)] font-semibold uppercase leading-none tracking-[-0.02em] ${className}`} aria-label="Yousaf Zahid">
      <span aria-hidden="true">Y</span>
      <svg viewBox="0 0 34 18" className="mx-[0.06em] h-[0.78em] w-auto" aria-hidden="true">
        <rect x="1.5" y="1.5" width="31" height="15" rx="7.5" fill="none" stroke="#daff00" strokeWidth="3" />
      </svg>
      <span aria-hidden="true">usaf&nbsp;zahid</span>
    </span>
  );
}
