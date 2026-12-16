import Link from "next/link";
import { moreWork, spreads, type Spread } from "../content";
import { projects } from "../data/projects";
import ProjectPlaceholder from "../components/ProjectPlaceholder";
import { Arrow, Btn, Lines, Shot } from "../components/ui";

function Picture({ src, title, placeholder, sizes, priority = false, className = "" }: { src?: string; title: string; placeholder?: Spread["placeholder"]; sizes: string; priority?: boolean; className?: string }) {
  if (src) return <Shot src={src} alt={`${title} screenshot`} sizes={sizes} priority={priority} className={className} />;
  return (
    <div className={`relative overflow-hidden bg-[#121212] ${className}`}>
      <ProjectPlaceholder kind={placeholder ?? "data"} />
    </div>
  );
}

// A company spread: the reference's strip of cards, a name and a tag over each picture.
function Group({ s }: { s: Spread }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {s.group!.map((g, k) => (
        <Link key={g.slug} href={`/projects/${g.slug}`} className="group block" data-reveal="rise" style={{ ["--r" as string]: k * 5 }}>
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <span className="mono text-[13px] md:text-[15px] font-medium text-white group-hover:text-[var(--lime)]">{g.title}</span>
            <span className="mono text-[13px] text-[var(--muted)]">{g.line}</span>
          </div>
          <Picture src={g.image} title={g.title} placeholder={g.placeholder} sizes="(min-width: 640px) 31vw, 100vw" className="cut aspect-[4/4.4]" />
        </Link>
      ))}
    </div>
  );
}

function SpreadView({ s, i }: { s: Spread; i: number }) {
  const flip = i % 2 === 1;
  const n = String(i + 1).padStart(2, "0");
  const long = s.title.length > 8;

  if (s.group) {
    return (
      <article id={`p-${s.slug}`} className="scroll-mt-24 border-t border-white/10 pt-6 pb-20 md:pb-28">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="mono text-[13px] text-[var(--muted)]">
              ({n}) <span className="text-white">{s.client}</span> / {s.group.length} products
            </p>
            <Lines as="h3" className="mt-4 text-[11vw] md:text-[48px] tracking-[-0.045em]" lines={[{ text: s.title }]} />
          </div>
          <div className="md:col-span-5" data-reveal="rise">
            <div className="flex items-end gap-4">
              <span className="display text-[48px] md:text-[48px] leading-[0.8] text-[var(--lime)]">{s.big.value}</span>
              <span className="mono pb-1 text-[13px] leading-[1.45] text-white/70">{s.big.label}</span>
            </div>
            <p className="mt-5 text-[16px] md:text-[17px] leading-snug text-white/85">
              {s.brief[0]}
              <span className="lime">{s.brief[1]}</span>
              {s.brief[2]}
            </p>
          </div>
        </div>
        <div className="mt-10">
          <Group s={s} />
        </div>
      </article>
    );
  }

  return (
    <article id={`p-${s.slug}`} className="scroll-mt-24 border-t border-white/10 pt-6 pb-20 md:pb-28">
      <div className="grid gap-8 md:grid-cols-12 md:gap-10">
        <Link
          href={`/projects/${s.slug}`}
          className={`group block md:col-span-7 ${flip ? "md:order-2" : ""}`}
          aria-label={`${s.title} case study`}
        >
          <div data-reveal="panel" className="cut">
            <Picture src={s.image} title={s.title} placeholder={s.placeholder} sizes="(min-width: 768px) 56vw, 100vw" priority={i === 0} className="aspect-[16/10.5]" />
          </div>
        </Link>

        <div className={`flex flex-col md:col-span-5 ${flip ? "md:order-1" : ""}`}>
          <div className="flex items-start justify-between gap-4">
            <p className="mono text-[13px] md:text-[13px] leading-[1.5] text-[var(--muted)]">
              <span className="text-white">({n})</span> {s.client}
              <br />
              {s.role}
            </p>
            <Link href={`/projects/${s.slug}`} className="grid h-10 w-10 shrink-0 place-items-center bg-[var(--lime)] text-black transition-transform hover:-translate-y-0.5" aria-label={`Open the ${s.title} case study`}>
              <Arrow />
            </Link>
          </div>

          <Lines
            as="h3"
            className={`mt-5 tracking-[-0.045em] ${long ? "text-[9.5vw] md:text-[44px]" : "text-[10.5vw] md:text-[48px]"}`}
            lines={[{ text: s.title }]}
          />
          <p className="mono mt-3 text-[13px] md:text-[13px] text-white/80">{s.line}</p>

          <div className="mt-7 flex items-end gap-4 border-t border-white/10 pt-6" data-reveal="rise">
            <span className="display whitespace-nowrap text-[48px] md:text-[56px] leading-[0.78] text-[var(--lime)]">{s.big.value}</span>
            <span className="mono max-w-[220px] pb-1 text-[13px] leading-[1.45] text-white/70">{s.big.label}</span>
          </div>
          {s.second && (
            <div className="mt-4 flex items-end gap-3" data-reveal="rise" style={{ ["--r" as string]: 4 }}>
              <span className="display whitespace-nowrap text-[30px] leading-[0.8]">{s.second.value}</span>
              <span className="mono pb-0.5 text-[13px] leading-[1.45] text-white/60">{s.second.label}</span>
            </div>
          )}

          <p className="mt-7 text-[16px] md:text-[17px] leading-snug text-white/85 max-w-[65ch]" data-reveal="rise" style={{ ["--r" as string]: 6 }}>
            {s.brief[0]}
            <span className="lime">{s.brief[1]}</span>
            {s.brief[2]}
          </p>

          <ol className="mt-7 border-t border-white/10">
            {s.built.map((b, k) => (
              <li key={b} className="mono flex gap-4 border-b border-white/10 py-2.5 text-[13px] md:text-[13px] leading-[1.45] text-white/75" data-reveal="slide" style={{ ["--r" as string]: k * 3 }}>
                <span className="text-[var(--lime)]">0{k + 1}</span>
                {b}
              </li>
            ))}
          </ol>
          <p className="mono mt-4 text-[13px] text-[var(--muted)]">Stack / {s.stack}</p>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const more = moreWork.map((key) => projects.find((p) => p.slug === key || p.title === key)).filter((p) => p != null);
  return (
    <section id="work" className="hatch scroll-mt-20 pt-20 md:pt-28" aria-labelledby="work-h">
      <div className="wrap">
        {/* header: the reference's filter list, a lime figure, and the stepped heading */}
        <div className="grid gap-10 pb-14 md:grid-cols-12 md:items-center md:pb-20">
          <nav className="order-2 md:order-1 md:col-span-3" aria-label="Projects on this page">
            <ul className="mono text-[13px] md:text-[17px] leading-[1.7]">
              {spreads.map((s, i) => (
                <li key={s.slug}>
                  <a href={`#p-${s.slug}`} className={`hover:text-[var(--lime)] ${i === 0 ? "font-medium text-white" : i < 4 ? "text-white/70" : "text-white/40"}`}>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="order-3 md:order-2 md:col-span-3">
            <p className="mono text-[22px] md:text-[24px] text-[var(--lime)]">
              © <span className="text-white/50">/</span> {String(spreads.length).padStart(2, "0")}
            </p>
            <p className="mono mt-2 text-[13px] md:text-[13px] leading-[1.4] text-white/80">
              My latest work first,
              <br />
              and what I did on each.
            </p>
          </div>
          <Lines
            id="work-h"
            className="order-1 text-[9.5vw] md:order-3 md:col-span-6 md:text-[48px] tracking-[-0.045em]"
            lines={[
              { text: "Selected" },
              { text: "work, latest", indent: "pl-[10%] md:pl-[12%]" },
              { text: <span className="lime">first.</span> },
            ]}
          />
        </div>

        {spreads.map((s, i) => (
          <SpreadView key={s.slug} s={s} i={i} />
        ))}
      </div>

      {/* more work: the reference's strip of cards running off the right edge */}
      <div className="border-t border-white/10 pt-8 pb-24 md:pb-36">
        <div className="wrap flex items-end justify-between gap-6">
          <Lines as="h3" className="text-[36px] md:text-[48px] tracking-[-0.04em]" lines={[{ text: <>More <span className="lime">work</span></> }]} />
          <Btn href="/projects">All work</Btn>
        </div>
        <div className="mt-10 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ul className="wrap flex w-max gap-4 md:w-full md:grid md:grid-cols-4">
            {more.map((p, k) => (
              <li key={p.title} className="w-[74vw] shrink-0 sm:w-[44vw] md:w-auto" data-reveal="rise" style={{ ["--r" as string]: k * 4 }}>
                <Link href={p.slug ? `/projects/${p.slug}` : "/projects"} className="group block">
                  <div className="mb-3 flex items-baseline justify-between gap-3">
                    <span className="mono text-[13px] md:text-[15px] font-medium group-hover:text-[var(--lime)]">{p.title}</span>
                    <span className="mono text-[13px] text-[var(--muted)]">{String(k + spreads.length + 1).padStart(2, "0")}</span>
                  </div>
                  {p.image ? (
                    <Shot src={p.image} alt={`${p.title} screenshot`} sizes="(min-width: 768px) 24vw, 74vw" className="cut aspect-[4/4.6]" />
                  ) : (
                    <div className="panel cut flex aspect-[4/4.6] flex-col justify-between p-5">
                      <span className="mono text-[13px] text-[var(--muted)]">{p.category}</span>
                      <span className="display text-[36px] leading-[0.86]">{p.title}</span>
                    </div>
                  )}
                  <p className="mono mt-3 text-[13px] leading-[1.45] text-white/60">{p.caseStudy?.role.split(":")[0] ?? p.category}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
