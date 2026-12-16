import Link from "next/link";
import { moreWork, spreads, type Spread } from "../content";
import { projects } from "../data/projects";
import { TermCard, Win, findProject, host } from "../components/Win";

function Pictures({ s, priority }: { s: Spread; priority: boolean }) {
  if (s.group) {
    return (
      <div className="grid grid-cols-2 gap-3 md:gap-4">
        {s.group.map((g, k) => {
          const p = findProject(g.slug);
          return (
            <Link key={g.slug} href={`/projects/${g.slug}`} className={`group block ${k === 0 ? "col-span-2" : ""}`}>
              <Win
                url={p?.url}
                label={g.title.toLowerCase()}
                image={p?.image ?? g.image}
                placeholder={p?.placeholder ?? g.placeholder}
                alt={`${g.title} screenshot`}
                aspect={k === 0 ? "aspect-[16/7]" : "aspect-[16/11]"}
                sizes="(min-width: 1024px) 34vw, 50vw"
                className="transition-colors group-hover:border-[var(--line-2)]"
              />
              <span className="mt-2 flex items-baseline justify-between gap-3 text-[13px]">
                <span className="font-medium">{g.title}</span>
                <span className="mono truncate text-[11.5px] text-[var(--muted)]">{g.line}</span>
              </span>
            </Link>
          );
        })}
      </div>
    );
  }
  const p = findProject(s.slug);
  return (
    <Link href={`/projects/${s.slug}`} className="group block">
      <Win
        url={p?.url}
        image={p?.image ?? s.image}
        placeholder={p?.image ? undefined : s.placeholder}
        alt={`${s.title} screenshot`}
        sizes="(min-width: 1024px) 60vw, 100vw"
        priority={priority}
        className="transition-[border-color] group-hover:border-[var(--line-2)]"
      />
    </Link>
  );
}

function SpreadView({ s, i }: { s: Spread; i: number }) {
  const flip = i % 2 === 1;
  const n = String(i + 1).padStart(2, "0");
  const p = findProject(s.slug);
  const h = s.group ? null : host(p?.url);
  return (
    <article className="grid gap-8 border-t border-[var(--line)] py-14 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-12">
      <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <Pictures s={s} priority={i === 0} />
      </div>

      <div className={`flex flex-col lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mono mr-1 text-[12px] text-[var(--yellow)]">{n}</span>
          <span className="chip chip-line">{s.role}</span>
          <span className="chip chip-line">{s.client}</span>
        </div>
        <h3 data-reveal="head" className="h-sec mt-4 !text-[clamp(28px,2.6vw,36px)]">{s.title}</h3>
        <p className="mono mt-2 text-[13px] text-[var(--muted)]">{s.line}</p>

        <p data-reveal="rise" className="mt-5 max-w-[60ch] text-[16px] leading-[1.6] text-[var(--text-2)]">
          {s.brief[0]}
          <span className="text-[var(--text)] underline decoration-[var(--yellow)] decoration-2 underline-offset-[5px]">{s.brief[1]}</span>
          {s.brief[2]}
        </p>

        <div data-reveal="rise" style={{ ["--r" as string]: 4 }} className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-[var(--line)] bg-[var(--line)]">
          {[s.big, ...(s.second ? [s.second] : [])].map((m, k) => (
            <div key={m.label} className={`bg-[var(--panel)] p-4 md:p-5 ${s.second ? "" : "col-span-2"}`}>
              <div className={`text-[34px] font-bold leading-none tracking-[-0.035em] md:text-[40px] ${k === 0 ? "text-[var(--yellow)]" : ""}`}>{m.value}</div>
              <p className="mt-2 text-[13px] leading-snug text-[var(--muted)]">{m.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 overflow-hidden rounded-[12px] border border-[var(--line)]">
          <div className="flex h-[36px] items-center justify-between gap-4 border-b border-[var(--line)] bg-[var(--bg-2)] px-4">
            <span className="kicker flex-none">what I built</span>
            <span className="kicker truncate">{s.stack}</span>
          </div>
          <ol>
            {s.built.map((b, k) => (
              <li key={b} data-reveal="type" style={{ ["--r" as string]: k * 4 }} className="grid grid-cols-[28px_1fr_auto] items-start gap-3 border-t border-[var(--line)] px-4 py-2.5 first:border-t-0">
                <span className="mono pt-[2px] text-[11.5px] text-[var(--muted-2)]">0{k + 1}</span>
                <span className="text-[14px] leading-snug text-[var(--text-2)]">{b}</span>
                <span className="chip !h-[20px] !text-[10.5px]">built</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
          {s.group ? (
            <span className="kicker">open any product for its case study</span>
          ) : (
            <Link href={`/projects/${s.slug}`} className="link-u font-medium">Read the case study</Link>
          )}
          {h && (
            <a href={p!.url!} target="_blank" rel="noopener noreferrer" className="mono text-[12.5px] text-[var(--muted)] hover:text-[var(--text)]">
              {h}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const more = moreWork.map((key) => projects.find((p) => p.slug === key || p.title === key)).filter((p) => p != null);
  return (
    <section id="work" className="wrap scroll-mt-20 pt-16 md:pt-24">
      <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <span className="path">work</span>
          <h2 data-reveal="head" className="h-sec mt-5">Products I&apos;ve shipped.</h2>
          <p className="mt-4 max-w-[460px] text-[16px] leading-relaxed text-[var(--muted)]">My latest work first, and what I did on each.</p>
        </div>
        <div className="md:col-span-4 md:text-right">
          <Link href="/projects" className="link-u text-[14px] font-medium">All {projects.length} in the archive</Link>
        </div>
      </div>

      {spreads.map((s, i) => (
        <SpreadView key={s.slug} s={s} i={i} />
      ))}

      <div className="border-t border-[var(--line)] pt-14 pb-24 md:pt-20 md:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="h-sec !text-[clamp(26px,2.4vw,32px)]">More work</h3>
          <Link href="/projects" className="link-u text-[14px] font-medium">All work</Link>
        </div>
        <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2">
          {more.map((p, k) => (
            <Link key={p.title} href={p.slug ? `/projects/${p.slug}` : "/projects"} className="group block" data-reveal="rise" style={{ ["--r" as string]: (k % 2) * 6 }}>
              {p.image ? (
                <Win url={p.url} label={p.title.toLowerCase()} image={p.image} alt={`${p.title} screenshot`} sizes="(min-width: 768px) 46vw, 100vw" reveal={false} className="transition-colors group-hover:border-[var(--line-2)]" />
              ) : (
                <TermCard title={p.title} category={p.category} />
              )}
              <div className="mt-3 flex items-baseline justify-between gap-4 text-[14px]">
                <span>
                  <span className="mono mr-2 text-[12px] text-[var(--yellow)]">{String(k + spreads.length + 1).padStart(2, "0")}</span>
                  <span className="font-medium">{p.title}</span>
                </span>
                <span className="text-right text-[13px] text-[var(--muted)]">{p.caseStudy?.role.split(":")[0] ?? p.category}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
