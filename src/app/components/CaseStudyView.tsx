import Link from "next/link";
import type { Project } from "../data/projects";
import { projects } from "../data/projects";
import { spreads } from "../content";
import { Win, host } from "./Win";
import Footer from "../home/Footer";

export default function CaseStudyView({ project }: { project: Project }) {
  const cs = project.caseStudy!;
  const spread = spreads.find((s) => s.slug === project.slug);
  const base = (project.image ?? "").replace("main.png", "");
  const gallery = project.image ? Array.from({ length: project.galleryCount ?? 0 }, (_, i) => `${base}${i + 1}.png`) : [];
  const shown = gallery.slice(0, gallery.length > 1 && gallery.length % 2 ? gallery.length - 1 : gallery.length);
  const withStudy = projects.filter((p) => p.slug && p.caseStudy);
  const next = withStudy[(withStudy.findIndex((p) => p.slug === project.slug) + 1) % withStudy.length];
  const numbers = spread ? [spread.big, ...(spread.second ? [spread.second] : [])] : [];
  const h = host(project.url);

  return (
    <>
      <main className="wrap pt-28 pb-20 md:pt-36">
        <div className="boot flex flex-wrap items-center justify-between gap-3">
          <p className="kicker flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-[var(--yellow)]" />
            <span className="text-[var(--yellow)]">{project.title.toLowerCase()}</span>
            <span>· case study</span>
          </p>
          <Link href="/projects" className="link-u text-[14px] font-medium">All work</Link>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="h-hero lg:col-span-7 !text-[clamp(36px,4.4vw,62px)]">
            <span className="line-mask"><span className="line-in" style={{ ["--d" as string]: "80ms" }}>{project.title}</span></span>
          </h1>
          <p className="boot max-w-[56ch] text-[16.5px] leading-[1.6] text-[var(--text-2)] lg:col-span-5 lg:pb-1" style={{ ["--d" as string]: "200ms" }}>
            {cs.overview}
          </p>
        </div>

        <div className="boot mt-8 grid gap-px overflow-hidden rounded-[14px] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3" style={{ ["--d" as string]: "260ms" }}>
          {[
            ["role", cs.role],
            ["stack", project.technologies.slice(0, 5).join(", ")],
            ["category", project.category],
          ].map(([k, v]) => (
            <div key={k} className="bg-[var(--panel)] p-4 md:p-5">
              <span className="kicker">{k}</span>
              <p className="mt-1.5 text-[14px] leading-snug">{v}</p>
            </div>
          ))}
        </div>

        <div className="boot mt-6" style={{ ["--d" as string]: "340ms" }}>
          <Win
            url={project.url}
            label={project.title.toLowerCase()}
            image={project.image}
            placeholder={project.placeholder}
            alt={`${project.title} screenshot`}
            aspect="aspect-[16/9]"
            sizes="(min-width: 1280px) 1200px, 100vw"
            priority
            reveal={false}
          />
        </div>

        <section className="mt-20 grid gap-8 md:mt-28 md:grid-cols-12">
          <span className="path md:col-span-3">the-brief</span>
          <p data-reveal="head" className="max-w-[40ch] text-[21px] font-semibold leading-[1.35] tracking-[-0.02em] md:col-span-9 md:text-[27px]">
            {spread ? (
              <>
                {spread.brief[0]}
                <span className="hl">{spread.brief[1]}</span>
                {spread.brief[2]}
              </>
            ) : (
              cs.problem
            )}
          </p>
        </section>

        {numbers.length > 0 && (
          <section className={`mt-14 grid gap-3 md:mt-20 ${numbers.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {numbers.map((n, i) => (
              <div key={n.label} data-reveal="rise" style={{ ["--r" as string]: i * 5 }} className="panel rounded-[14px] p-6 md:p-8">
                <div className={`text-[40px] font-bold leading-none tracking-[-0.04em] md:text-[48px] ${i === 0 ? "text-[var(--yellow)]" : ""}`}>{n.value}</div>
                <p className="mt-3 max-w-[420px] text-[14.5px] leading-snug text-[var(--muted)]">{n.label}</p>
              </div>
            ))}
          </section>
        )}

        <section className="mt-20 md:mt-28">
          <div className="panel overflow-hidden rounded-[14px]">
            <div className="flex h-[42px] items-center justify-between border-b border-[var(--line)] bg-[var(--bg-2)] px-4">
              <span className="flex items-center gap-3">
                <span className="win-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="kicker">what I built</span>
              </span>
              <span className="kicker">{cs.build.length} parts</span>
            </div>
            <ol>
              {cs.build.map((b, i) => (
                <li key={i} data-reveal="type" style={{ ["--r" as string]: i * 3 }} className="grid grid-cols-[36px_1fr] items-start gap-3 border-t border-[var(--line)] px-4 py-4 first:border-t-0 md:grid-cols-[48px_1fr_auto] md:px-6">
                  <span className="mono pt-[3px] text-[12px] text-[var(--yellow)]">0{i + 1}</span>
                  <p className="max-w-[70ch] text-[15px] leading-relaxed md:text-[16px]">{b}</p>
                  <span className="chip hidden md:inline-flex">built</span>
                </li>
              ))}
            </ol>
          </div>
          {spread == null && (
            <p className="mt-6 max-w-[760px] text-[15.5px] leading-relaxed text-[var(--muted)]">
              <span className="font-semibold text-[var(--text)]">Result. </span>
              {cs.impact}
            </p>
          )}
        </section>

        {shown.length > 0 && (
          <section className="mt-20 md:mt-28">
            <span className="path">more-screens</span>
            <div className={`mt-6 grid gap-6 ${shown.length > 1 ? "md:grid-cols-2" : ""}`}>
              {shown.map((src, i) => (
                <a key={src} href={src} target="_blank" rel="noopener noreferrer" className="block">
                  <Win url={project.url} label={project.title.toLowerCase()} image={src} alt={`${project.title} screen ${i + 1}`} sizes="(min-width: 768px) 46vw, 100vw" />
                </a>
              ))}
            </div>
          </section>
        )}

        {project.url && (
          <div className="mt-14 flex flex-wrap items-center gap-4">
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-y">Visit the live site</a>
            {h && <span className="mono text-[13px] text-[var(--muted)]">{h}</span>}
          </div>
        )}

        {next && next.slug !== project.slug && (
          <Link href={`/projects/${next.slug}`} className="group panel mt-24 flex flex-wrap items-end justify-between gap-6 rounded-[20px] p-6 md:mt-32 md:p-10">
            <div>
              <span className="kicker">next case study</span>
              <span className="mt-3 block text-[clamp(30px,3.6vw,48px)] font-bold leading-none tracking-[-0.035em] transition-colors group-hover:text-[var(--yellow)]">
                {next.title}
              </span>
            </div>
            <span className="mono text-[13px] text-[var(--muted)]">{next.category}</span>
          </Link>
        )}
      </main>
      <Footer />
    </>
  );
}
