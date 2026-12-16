import Image from "next/image";
import Link from "next/link";
import { moreWork, spreads, type Spread } from "../content";
import { projects } from "../data/projects";
import ProjectPlaceholder from "../components/ProjectPlaceholder";

// A company spread shows its products together, each tile opening its own case study.
function Group({ s }: { s: Spread }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4">
      {s.group!.map((g, k) => (
        <Link
          key={g.slug}
          href={`/projects/${g.slug}`}
          data-reveal="frame"
          style={{ ["--r" as string]: k * 4 }}
          className={`group relative block overflow-hidden rounded-[4px] bg-[var(--ink)] ${k === 0 ? "col-span-2 aspect-[16/7]" : "aspect-[16/11]"}`}
        >
          {g.image ? (
            <Image src={g.image} alt={`${g.title} screenshot`} fill sizes="(min-width: 768px) 31vw, 50vw" className="frame-img object-cover object-left-top" />
          ) : (
            <div className="frame-img absolute inset-0">
              <ProjectPlaceholder kind={g.placeholder!} />
            </div>
          )}
          <span className="absolute bottom-2 left-2 rounded-[3px] bg-[var(--paper)] px-2 py-1 text-[11px] md:text-[12px] font-medium transition-colors group-hover:bg-[var(--orange)]">
            {g.title} <span className="text-[var(--muted)] group-hover:text-[var(--ink)]">· {g.line}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

function Picture({ s, priority = false }: { s: Spread; priority?: boolean }) {
  if (s.group) return <Group s={s} />;
  return (
    <div data-reveal="frame" className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-[var(--ink)]">
      {s.image ? (
        <Image src={s.image} alt={`${s.title} screenshot`} fill sizes="(min-width: 768px) 62vw, 100vw" className="frame-img object-cover object-left-top" priority={priority} />
      ) : (
        <div className="frame-img absolute inset-0">
          <ProjectPlaceholder kind={s.placeholder!} />
        </div>
      )}
    </div>
  );
}

// Long names step down so a title never breaks mid-word.
function titleSize(t: string) {
  if (t.length <= 6) return "text-[24vw] md:text-[10.5vw] xl:text-[150px]";
  if (t.length <= 9) return "text-[18vw] md:text-[10.5vw] xl:text-[150px]";
  return "text-[12.5vw] md:text-[7.4vw] xl:text-[106px]";
}

function SpreadView({ s, i }: { s: Spread; i: number }) {
  const flip = i % 2 === 1;
  const n = String(i + 1).padStart(2, "0");
  return (
    <article className="border-t border-[var(--line-strong)] pt-5 pb-20 md:pb-32">
      <div className="flex items-center justify-between text-[13px]">
        <span className="tag">({n})</span>
        {s.group ? (
          <span className="tag">({s.group.length} products)</span>
        ) : (
          <Link href={`/projects/${s.slug}`} className="link-u font-medium">
            Case study
          </Link>
        )}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end">
        <h3 data-reveal="big" className={`display md:col-span-8 ${titleSize(s.title)}`}>
          {s.title}
        </h3>
        <dl className="grid grid-cols-3 gap-4 text-[12px] md:col-span-4 md:pb-3">
          {[
            ["Role", s.role],
            ["Client", s.client],
            ["Stack", s.stack],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="tag">{k}</dt>
              <dd className="mt-1 font-medium leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-3 text-[15px] text-[var(--muted)]">{s.line}</p>

      <div className={`mt-10 grid gap-8 md:grid-cols-12 md:gap-10`}>
        <div className={`md:col-span-8 ${flip ? "md:order-2" : ""}`}>
          <Picture s={s} priority={i === 0} />
        </div>
        <div className={`md:col-span-4 flex flex-col justify-between gap-8 ${flip ? "md:order-1" : ""}`}>
          <div data-reveal="rise">
            <div className="display text-[96px] md:text-[150px] leading-[0.85] text-[var(--orange)]">{s.big.value}</div>
            <p className="mt-3 max-w-[280px] text-[14px] leading-snug text-[var(--muted)]">{s.big.label}</p>
            {s.second && (
              <div className="mt-8 flex items-end gap-4 border-t border-[var(--line)] pt-5">
                <div className="display text-[48px] md:text-[56px] leading-[0.85]">{s.second.value}</div>
                <p className="pb-1 text-[13px] leading-snug text-[var(--muted)]">{s.second.label}</p>
              </div>
            )}
          </div>
          <p data-reveal="rise" style={{ ["--r" as string]: 6 }} className="text-[19px] md:text-[21px] font-medium leading-snug tracking-[-0.01em]">
            {s.brief[0]}
            <span className="hl">{s.brief[1]}</span>
            {s.brief[2]}
          </p>
        </div>
      </div>

      <ol className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2 md:grid-cols-4">
        {s.built.map((b, k) => (
          <li key={b} data-reveal="rise" style={{ ["--r" as string]: k * 3 }} className="border-t border-[var(--line)] pt-3 text-[13px] leading-snug">
            <span className="tag mr-2">0{k + 1}</span>
            {b}
          </li>
        ))}
      </ol>
    </article>
  );
}

export default function Work() {
  const more = moreWork.map((key) => projects.find((p) => p.slug === key || p.title === key)).filter((p) => p != null);
  return (
    <section id="work" className="wrap scroll-mt-20 pt-10 md:pt-16">
      <div className="mb-10 md:mb-16 flex flex-wrap items-end justify-between gap-4">
        <h2 data-reveal="big" className="display text-[22vw] md:text-[12vw] xl:text-[172px]">Selected work</h2>
        <p className="max-w-[300px] text-[13px] text-[var(--muted)] md:pb-4">
          My latest work first, and what I did on each.
        </p>
      </div>

      {spreads.map((s, i) => (
        <SpreadView key={s.slug} s={s} i={i} />
      ))}

      {/* the rest, as the reference's two-up grid */}
      <div className="border-t border-[var(--line-strong)] pt-5 pb-24 md:pb-36">
        <div className="flex items-center justify-between">
          <h3 className="display text-[56px] md:text-[88px]">More work</h3>
          <Link href="/projects" className="link-u text-[13px] font-medium">All work</Link>
        </div>
        <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2">
          {more.map((p, k) => (
            <Link key={p.title} href={p.slug ? `/projects/${p.slug}` : "/projects"} className="group block" data-reveal="rise" style={{ ["--r" as string]: (k % 2) * 6 }}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-[var(--paper-3)]">
                {p.image ? (
                  <Image src={p.image} alt={`${p.title} screenshot`} fill sizes="(min-width: 768px) 46vw, 100vw" className="object-cover object-left-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]" />
                ) : (
                  <div className="ink-field flex h-full w-full flex-col justify-between p-6 md:p-8">
                    <span className="text-[12px] text-[#a9a9a4]">{p.category}</span>
                    <span className="display text-[64px] md:text-[96px] leading-[0.88]">{p.title}</span>
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-4 text-[13px]">
                <span>
                  <span className="tag mr-2">{String(k + spreads.length + 1).padStart(2, "0")}</span>
                  <span className="font-medium">{p.title}</span>
                </span>
                <span className="text-[var(--muted)] text-right">{p.caseStudy?.role.split(":")[0] ?? "Worked on it"}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
