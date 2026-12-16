// Re-mounts on every navigation, so each page rises in as it arrives (globals.css .page-in).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
