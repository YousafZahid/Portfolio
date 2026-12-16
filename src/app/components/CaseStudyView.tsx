import Link from "next/link";
import type { Project } from "../data/projects";
import { projects } from "../data/projects";
import { spreads } from "../content";
import ProjectPlaceholder from "./ProjectPlaceholder";
import { Arrow, Btn, Lines, Shot } from "./ui";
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
  const long = project.title.length > 12;

  return (
    <>
      <main className="page-in">
        {/* header in the hero's world */}
        <section className="field-dark relative overflow-hidden pt-28 md:pt-36">
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[26.5%] hidden w-px bg-white/[0.07] md:block" />
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[74.5%] hidden w-px bg-white/[0.07] md:block" />
          <div className="wrap relative">
            <div className="mono flex items-center justify-between text-[13px]">
              <Link href="/projects" className="text-white hover:text-[var(--lime)]">
                [all work]
              </Link>
              <span className="text-[var(--lime)]">{project.category}</span>
            </div>

            <h1 className={`display rise-in mt-10 tracking-[-0.045em] ${long ? "text-[9vw] md:text-[48px]" : "text-[10.5vw] md:text-[72px]"}`}>
              {project.title}
              <span className="caret" aria-hidden="true" />
            </h1>

            <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-start">
              <p className="text-[17px] md:col-span-6 md:text-[22px] leading-snug text-white/90">{cs.overview}</p>
              <dl className="mono grid grid-cols-2 gap-6 text-[13px] md:col-span-4 md:col-start-9 md:text-[13px]">
                <div>
                  <dt className="text-[var(--muted)]">Role</dt>
                  <dd className="mt-1 leading-[1.5] text-white">{cs.role}</dd>
                </div>
                <div>
                  <dt className="text-[var(--muted)]">Stack</dt>
                  <dd className="mt-1 leading-[1.5] text-white">{project.technologies.slice(0, 5).join(", ")}</dd>
                </div>
              </dl>
            </div>

            <div className="rise-in relative mt-12 md:mt-16" style={{ ["--d" as string]: "200ms" }}>
              {project.image ? (
                <Shot src={project.image} alt={`${project.title} screenshot`} sizes="100vw" priority className="cut aspect-[16/9]" />
              ) : project.placeholder ? (
                <div className="cut relative aspect-[16/9] overflow-hidden">
                  <ProjectPlaceholder kind={project.placeholder} />
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <section className="ground pb-20 md:pb-28">
          <div className="wrap">
            <div className="grid gap-8 pt-20 md:grid-cols-12 md:pt-28">
              <div className="md:col-span-3">
                <span className="tagbox">The brief</span>
              </div>
              <p data-reveal="rise" className="max-w-[40ch] text-[22px] md:col-span-9 md:text-[26px] font-medium leading-[1.25] tracking-[-0.01em]">
                {spread ? (
                  <>
                    {spread.brief[0]}
                    <span className="lime">{spread.brief[1]}</span>
                    {spread.brief[2]}
                  </>
                ) : (
                  cs.problem
                )}
              </p>
            </div>

            {numbers.length > 0 && (
              <div className={`mt-16 grid gap-4 md:mt-24 ${numbers.length > 1 ? "sm:grid-cols-2" : ""}`}>
                {numbers.map((n, i) => (
                  <div key={n.label} data-reveal="panel" style={{ ["--r" as string]: i * 5 }} className={`cut p-6 md:p-10 ${i === 0 ? "bg-[var(--lime-deep)]" : "panel"}`}>
                    <div className={`display text-[48px] md:text-[56px] leading-[0.8] ${i === 0 ? "text-[var(--lime)]" : ""}`}>{n.value}</div>
                    <p className="mono mt-4 max-w-[360px] text-[13px] leading-[1.5] text-white/75">{n.label}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-20 md:mt-28">
              <Lines className="text-[10vw] md:text-[48px] tracking-[-0.045em]" lines={[{ text: <>What I <span className="lime">built</span></> }]} />
              <ol className="mt-8 border-t border-white/10">
                {cs.build.map((b, i) => (
                  <li key={i} data-reveal="slide" style={{ ["--r" as string]: i * 2 }} className="grid grid-cols-[64px_1fr] gap-4 border-b border-white/10 py-5 md:grid-cols-12 md:py-6">
                    <span className="display text-[26px] leading-[0.9] text-[var(--lime)] md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-[15px] md:col-span-9 md:text-[17px] leading-relaxed text-white/85">{b}</p>
                  </li>
                ))}
              </ol>
              {spread == null && (
                <p className="mono mt-8 max-w-[720px] text-[13px] leading-[1.6] text-white/70">
                  <span className="text-[var(--lime)]">Result / </span>
                  {cs.impact}
                </p>
              )}
            </div>

            {shown.length > 0 && (
              <div className="mt-20 md:mt-28">
                <span className="tagbox">More screens</span>
                <div className={`mt-6 grid gap-4 ${shown.length > 1 ? "md:grid-cols-2" : ""}`}>
                  {shown.map((src, i) => (
                    <a key={src} href={src} target="_blank" rel="noopener noreferrer" data-reveal="rise" style={{ ["--r" as string]: (i % 2) * 6 }} className="group block">
                      <Shot src={src} alt={`${project.title} screen ${i + 1}`} sizes="(min-width: 768px) 46vw, 100vw" className="cut aspect-[16/10]" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {project.url && (
              <div className="mt-14">
                <Btn href={project.url} external lime>
                  Visit the live site
                </Btn>
              </div>
            )}
          </div>
        </section>

        {next && next.slug !== project.slug && (
          <section className="hatch">
            <Link href={`/projects/${next.slug}`} className="wrap group block py-16 md:py-24">
              <span className="mono text-[13px] text-[var(--muted)]">Next project</span>
              <span className="mt-4 flex items-end justify-between gap-6">
                <span className="display text-[10vw] md:text-[64px] tracking-[-0.045em] transition-colors group-hover:text-[var(--lime)]">{next.title}</span>
                <span className="mb-3 grid h-14 w-14 shrink-0 place-items-center bg-[var(--lime)] text-black md:h-20 md:w-20">
                  <Arrow className="h-5 w-5" />
                </span>
              </span>
            </Link>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
