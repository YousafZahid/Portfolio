import Image from "next/image";
import Link from "next/link";
import { moreWork, spreads, type Spread } from "../content";
import { projects, type Project } from "../data/projects";
import BrowserWindow, { addressFor } from "../components/BrowserWindow";
import ProjectPlaceholder from "../components/ProjectPlaceholder";

// The reference's mission frame: a picture filling a dark panel with a tall second crop at its edge and a row of
// words spread under it. Here the picture is the product in its browser window on the lilac field, the crop is a
// second real screen, and the title is set in pale display type that the frame cuts through.

const find = (slug: string) => projects.find((p) => p.slug === slug);

function Stage({ s, p, priority }: { s: Spread; p?: Project; priority: boolean }) {
  const image = s.image ?? p?.image;
  const base = (p?.image ?? "").replace("main.png", "");
  const second = p?.image && (p.galleryCount ?? 0) > 0 ? `${base}1.png` : null;
  const url = addressFor(p?.url, s.title.toLowerCase());
  return (
    <div className="field relative overflow-hidden rounded-[6px] aspect-[4/3] md:aspect-[16/8]">
      <span className="absolute left-4 top-4 md:left-6 md:top-5 z-10 text-[11px] font-semibold text-[var(--ink)]">{url}</span>
      <div className={`drift absolute left-[5%] top-[14%] md:top-[13%] ${second ? "w-[90%] md:w-[66%]" : "w-[90%] md:w-[78%]"}`}>
        <BrowserWindow
          src={image}
          placeholder={s.placeholder}
          url={url}
          alt={`${s.title} screenshot`}
          sizes="(min-width: 768px) 60vw, 92vw"
          priority={priority}
        />
      </div>
      {second && (
        <div className="absolute inset-y-0 right-0 hidden md:block w-[24%] overflow-hidden border-l border-white/30">
          <Image src={second} alt={`${s.title}, another screen`} fill sizes="24vw" className="object-cover object-left-top" />
        </div>
      )}
    </div>
  );
}

function GroupStage({ s }: { s: Spread }) {
  return (
    <div className="field relative overflow-hidden rounded-[6px] p-4 md:p-8">
      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        {s.group!.map((g, k) => {
          const p = find(g.slug);
          return (
            <Link key={g.slug} href={`/projects/${g.slug}`} className="group block" data-reveal="rise" style={{ ["--r" as string]: k * 4 }}>
              <div className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5">
                <BrowserWindow src={g.image} placeholder={g.placeholder} url={addressFor(p?.url, g.title.toLowerCase())} alt={`${g.title} screenshot`} sizes="(min-width: 768px) 30vw, 92vw" />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-3 text-[13px] text-[var(--ink)]">
                <span className="font-semibold">{g.title}</span>
                <span className="text-[var(--ink-muted)]">{g.line}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function SpreadView({ s, i }: { s: Spread; i: number }) {
  const p = find(s.slug);
  const n = String(i + 1).padStart(2, "0");
  return (
    <article className="pt-14 md:pt-20">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pb-4">
        <h3 className="h-sec">
          <span className="mr-3 text-[var(--pale-3)]">{n}</span>
          {s.title}
        </h3>
        <span className="label">{s.line}</span>
      </div>
      <div data-reveal="frame" className="frame p-2 md:p-3">
        {s.group ? <GroupStage s={s} /> : <Stage s={s} p={p} priority={i === 0} />}
        {/* the row of words under the picture */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 px-2 pt-3 pb-1 text-[12px] md:flex md:justify-between md:text-[13px]">
          <span className="font-semibold text-white">{s.title}</span>
          <span className="text-right md:text-left">{s.role}</span>
          <span className="text-[var(--pale-2)]">{s.client}</span>
          <span className="text-right md:text-left text-[var(--pale-2)]">{s.stack}</span>
        </div>
      </div>

      <div className="mt-6 grid gap-2 md:grid-cols-12">
        <div data-reveal="tile" className="tile rounded-[6px] p-5 md:p-7 md:col-span-4 flex flex-col justify-between gap-8 min-h-[200px]">
          <div>
            <div className="h-num">{s.big.value}</div>
            <p className="mt-3 max-w-[300px] text-[14px] leading-snug text-[var(--ink-muted)]">{s.big.label}</p>
          </div>
          {s.second && (
            <div className="flex items-end gap-3 border-t border-[var(--hair-ink)] pt-4">
              <span className="display whitespace-nowrap text-[28px] leading-[0.95] tracking-[-0.03em]">{s.second.value}</span>
              <span className="pb-0.5 text-[12px] leading-snug text-[var(--ink-muted)]">{s.second.label}</span>
            </div>
          )}
        </div>
        <div data-reveal="rise" style={{ ["--r" as string]: 5 }} className="frame md:col-span-8 p-5 md:p-7 flex flex-col justify-between gap-8">
          <div>
            <p className="measure text-[16px] md:text-[17px] font-medium leading-[1.55] text-white">
              {s.brief[0]}
              <span className="text-[var(--lilac)]">{s.brief[1]}</span>
              {s.brief[2]}
            </p>
          </div>
          <div>
            <ol className="grid gap-x-6 sm:grid-cols-2">
              {s.built.map((b, k) => (
                <li key={b} className="flex gap-3 border-t border-[var(--hair)] py-2.5 text-[14px] leading-snug">
                  <span className="text-[var(--pale-3)]">0{k + 1}</span>
                  {b}
                </li>
              ))}
            </ol>
            {!s.group && (
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href={`/projects/${s.slug}`} className="btn-lilac !h-10 !px-5 !text-[13px]">Case study</Link>
                {p?.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-ghost !h-10 !px-5 !text-[13px]">
                    {addressFor(p.url, "")}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const more = moreWork.map((key) => projects.find((p) => p.slug === key || p.title === key)).filter((p): p is Project => p != null);
  return (
    <section id="work" className="wrap scroll-mt-16 pt-24 md:pt-32">
      <div className="h-row !mb-0">
        <h2 className="h-sec">Selected work</h2>
        <p className="label">My latest work first, and what I did on each.</p>
      </div>

      {spreads.map((s, i) => (
        <SpreadView key={s.slug} s={s} i={i} />
      ))}

      {/* the rest, two up */}
      <div className="pt-20 md:pt-28">
        <div className="h-row !mb-0">
          <h3 className="h-sec">More work</h3>
          <Link href="/projects" className="link-u text-[13px] font-medium">All work</Link>
        </div>
        <div className="mt-6 grid gap-2 md:grid-cols-2">
          {more.map((p, k) => (
            <Link key={p.title} href={p.slug ? `/projects/${p.slug}` : "/projects"} className="group frame block p-2 md:p-3" data-reveal="rise" style={{ ["--r" as string]: (k % 2) * 6 }}>
              <div className="field relative aspect-[16/10] overflow-hidden rounded-[6px]">
                {p.image ? (
                  <div className="absolute left-[8%] top-[12%] w-[84%] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-2">
                    <BrowserWindow src={p.image} url={addressFor(p.url, p.title.toLowerCase())} alt={`${p.title} screenshot`} sizes="(min-width: 768px) 40vw, 84vw" />
                  </div>
                ) : p.placeholder ? (
                  <ProjectPlaceholder kind={p.placeholder} />
                ) : (
                  <div className="flex h-full flex-col justify-between p-6 md:p-8">
                    <span className="label-ink">{p.category}</span>
                    <span className="display text-[36px] md:text-[44px] leading-[1] tracking-[-0.03em]">{p.title}</span>
                  </div>
                )}
              </div>
              <div className="flex items-baseline justify-between gap-4 px-2 pt-3 pb-1 text-[13px]">
                <span>
                  <span className="mr-3 font-semibold text-white">{String(k + spreads.length + 1).padStart(2, "0")}</span>
                  <span className="text-[var(--pale)]">{p.title}</span>
                </span>
                <span className="text-right text-[var(--pale-2)]">{p.caseStudy?.role.split(":")[0] ?? "Worked on it"}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
