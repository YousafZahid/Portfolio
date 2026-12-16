import Link from "next/link";
import { contact, heroStats, positioning, spreads } from "../content";
import ShipFeed, { type FeedItem } from "../components/ShipFeed";
import { CountUp } from "../components/CountUp";
import { findProject, host } from "../components/Win";

const shortRole: Record<string, string> = {
  hullawave: "sole dev",
  kahlo: "sole dev",
  "8x-scout": "main dev",
  sync: "client app",
};

const feed: FeedItem[] = spreads.slice(0, 4).map((s) => {
  const p = findProject(s.slug);
  return { slug: s.slug, title: s.title, line: s.line, role: shortRole[s.slug] ?? "developer", host: host(p?.url), image: p?.image ?? s.image };
});

// The three facts under the hero, set the way the reference sets its three promises.
const promises = [
  { title: "Sole developer of four products", text: "HullaWave, Kahlo, ilmVault for Institutions and Rislix." },
  { title: "Lead developer on TransWord", text: "Revenue grew 3x over the period I led development." },
  { title: "New codebase, shipping in days", text: "Kahlo: taken over and rebuilt in two weeks." },
];

function Stat({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  return m ? <CountUp to={Number(m[1])} suffix={m[2]} /> : <>{value}</>;
}

export default function Hero() {
  return (
    <section aria-label="Introduction" className="relative">
      <div className="wrap grid items-center gap-12 pt-[112px] pb-16 md:pt-[148px] lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-12 lg:pb-24 xl:gap-16">
        <div>
          <p className="boot kicker flex items-start gap-2" style={{ ["--d" as string]: "60ms" }}>
            <span className="mt-[5px] h-[6px] w-[6px] flex-none rounded-full bg-[var(--yellow)]" />
            <span>full stack developer · open to full-time roles and freelance projects</span>
          </p>

          <h1 className="h-hero mt-5">
            <span className="line-mask"><span className="line-in" style={{ ["--d" as string]: "120ms" }}>I build products</span></span>
            <span className="line-mask"><span className="line-in" style={{ ["--d" as string]: "200ms" }}>and keep them</span></span>
            <span className="line-mask"><span className="line-in" style={{ ["--d" as string]: "280ms" }}><span className="accent sweep">growing.</span></span></span>
          </h1>

          <p className="boot mt-6 max-w-[52ch] text-[16px] leading-[1.6] text-[var(--text-2)] md:text-[17px]" style={{ ["--d" as string]: "420ms" }}>
            {positioning.body} Python (Django, FastAPI) and React/Next.js, taken to production.
          </p>

          <div className="boot mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: "520ms" }}>
            <Link href="#work" className="btn-y">See the work</Link>
            <a href={contact.cv} download className="btn-o">Download CV</a>
          </div>

          <dl className="boot mt-9 grid max-w-[600px] grid-cols-1 gap-x-6 gap-y-2 sm:flex sm:flex-wrap sm:gap-x-7" style={{ ["--d" as string]: "620ms" }}>
            {heroStats.map((s) => (
              <div key={s.label} className="mono flex items-baseline gap-2 whitespace-nowrap text-[12.5px]">
                <dt className="font-semibold text-[var(--text)]"><Stat value={s.value} /></dt>
                <dd className="text-[var(--muted)]">{s.label.toLowerCase()}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="slide-in" style={{ ["--d" as string]: "380ms" }}>
          <ShipFeed items={feed} more="TransWord, ilmVault and Rislix are further down." />
        </div>
      </div>

      <div className="wrap">
        <ol className="panel grid rounded-[14px] md:grid-cols-3">
          {promises.map((p, i) => (
            <li key={p.title} data-reveal="rise" style={{ ["--r" as string]: i * 6 }} className={`p-6 md:p-8 ${i > 0 ? "border-t border-[var(--line)] md:border-t-0 md:border-l" : ""}`}>
              <span className="mono text-[12px] text-[var(--yellow)]">0{i + 1}</span>
              <h2 className="h-card mt-3 text-[17px]">{p.title}</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--muted)]">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
