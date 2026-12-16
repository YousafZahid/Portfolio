import Link from "next/link";
import type { Project } from "../data/projects";
import { projects } from "../data/projects";
import { spreads } from "../content";
import Footer from "../home/Footer";
import BrowserWindow, { addressFor } from "./BrowserWindow";

// A case study in the hero's world: the project's name huge across the lilac field and its product rising out of
// the field's floor where the portrait stands on the home page; then the night frames.
export default function CaseStudyView({ project }: { project: Project }) {
  const cs = project.caseStudy!;
  const spread = spreads.find((s) => s.slug === project.slug);
  const base = (project.image ?? "").replace("main.png", "");
  const gallery = project.image ? Array.from({ length: project.galleryCount ?? 0 }, (_, i) => `${base}${i + 1}.png`) : [];
  const withStudy = projects.filter((p) => p.slug && p.caseStudy);
  const next = withStudy[(withStudy.findIndex((p) => p.slug === project.slug) + 1) % withStudy.length];
  const numbers = spread ? [spread.big, ...(spread.second ? [spread.second] : [])] : [];
  const url = addressFor(project.url, project.title.toLowerCase());

  return (
    <>
      <main>
        <section className="field relative overflow-hidden pt-24 md:pt-24">
          <div className="wrap flex items-center justify-between text-[13px] font-medium">
            <Link href="/projects" className="link-u">All work</Link>
            <span className="text-[var(--ink-muted)]">{project.category}</span>
          </div>
          <h1 className="wrap display mt-10 md:mt-14 text-[44px] md:text-[64px] leading-[1] tracking-[-0.04em] fade-in">{project.title}</h1>
          <div className="wrap mt-6 grid gap-6 md:grid-cols-12 md:items-end text-[14px]">
            <p className="md:col-span-6 measure text-[16px] md:text-[17px] font-medium leading-[1.55]">{cs.overview}</p>
            <dl className="md:col-span-5 md:col-start-8 grid grid-cols-2 gap-4">
              <div>
                <dt className="label-ink">Role</dt>
                <dd className="mt-1 font-semibold leading-snug">{cs.role}</dd>
              </div>
              <div>
                <dt className="label-ink">Stack</dt>
                <dd className="mt-1 font-semibold leading-snug">{project.technologies.slice(0, 5).join(", ")}</dd>
              </div>
            </dl>
          </div>
          {/* the product rises out of the field's floor */}
          <div className="portrait-rise mx-auto mt-10 md:mt-14 w-[min(calc(100vw-var(--gutter)*2),1120px)] -mb-[8%] md:-mb-[14%]">
            <BrowserWindow src={project.image} placeholder={project.placeholder} url={url} alt={`${project.title} screenshot`} sizes="(min-width: 768px) 1100px, 92vw" priority />
          </div>
        </section>

        <div className="night relative z-10 rounded-t-[24px] -mt-6 pb-4">
          <div className="wrap pt-20 md:pt-28">
            <section className="grid gap-6 md:grid-cols-12">
              <h2 className="h-sec md:col-span-3">The brief</h2>
              <p data-reveal="rise" className="md:col-span-9 measure text-[18px] md:text-[20px] font-medium leading-[1.5] text-white">
                {spread ? (
                  <>
                    {spread.brief[0]}
                    <span className="text-[var(--lilac)]">{spread.brief[1]}</span>
                    {spread.brief[2]}
                  </>
                ) : (
                  cs.problem
                )}
              </p>
            </section>

            {numbers.length > 0 && (
              <section className="frame mt-14 md:mt-20 grid gap-2 p-2 md:p-3 md:grid-cols-2">
                {numbers.map((n, i) => (
                  <div key={n.label} data-reveal="tile" style={{ ["--r" as string]: i * 5 }} className={`tile flex min-h-[170px] flex-col justify-between rounded-[6px] p-5 md:p-7 ${i === 1 ? "md:items-end md:text-right" : ""}`}>
                    <div className="h-num">{n.value}</div>
                    <p className="max-w-[360px] text-[16px] md:text-[17px] font-semibold leading-snug">{n.label}</p>
                  </div>
                ))}
                {numbers.length === 1 && (
                  <div className="frame flex min-h-[170px] flex-col justify-end rounded-[6px] !bg-[var(--night-3)] p-5 md:p-7">
                    <span className="label">The result</span>
                    <p className="mt-2 text-[16px] md:text-[17px] font-medium leading-snug text-white">{cs.impact}</p>
                  </div>
                )}
              </section>
            )}

            <section className="pt-24 md:pt-32">
              <div className="h-row">
                <h2 className="h-sec">What I built</h2>
                <span className="label">{cs.build.length} parts</span>
              </div>
              <ol className="frame bars p-2 md:p-3">
                {cs.build.map((b, i) => (
                  <li key={i} data-first={i === 0 ? "" : undefined} tabIndex={0} className="bar-row grid grid-cols-[44px_1fr] md:grid-cols-12 gap-3 rounded-[4px] border-t border-[var(--hair)] px-3 py-5 md:px-4 text-[var(--pale)] outline-none first:border-t-0">
                    <span className="display text-[20px] md:text-[22px] leading-[1.2] md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                    <p className="md:col-span-9 measure text-[16px] leading-relaxed">{b}</p>
                  </li>
                ))}
              </ol>
              {spread == null && (
                <p className="mt-8 max-w-[760px] text-[15px] leading-relaxed text-[var(--pale-2)]">
                  <span className="font-semibold text-white">Result. </span>
                  {cs.impact}
                </p>
              )}
            </section>

            {gallery.length > 0 && (
              <section className="pt-20 md:pt-28">
                <div className="h-row"><h2 className="h-sec">More screens</h2></div>
                <div className="frame p-2 md:p-3">
                  <div className={`field grid gap-6 rounded-[6px] p-4 md:p-10 ${gallery.length > 1 ? "md:grid-cols-2" : ""}`}>
                    {gallery.slice(0, gallery.length > 1 && gallery.length % 2 ? gallery.length - 1 : gallery.length).map((src, i) => (
                      <a key={src} href={src} target="_blank" rel="noopener noreferrer" data-reveal="rise" style={{ ["--r" as string]: (i % 2) * 6 }} className="block transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5">
                        <BrowserWindow src={src} url={url} alt={`${project.title} screen ${i + 1}`} sizes="(min-width: 768px) 46vw, 92vw" />
                      </a>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {project.url && (
              <div className="mt-12">
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-lilac">Visit {url}</a>
              </div>
            )}

            {next && next.slug !== project.slug && (
              <Link href={`/projects/${next.slug}`} className="group mt-20 md:mt-28 block border-t border-[var(--hair)] pt-5">
                <span className="label">Next project</span>
                <span className="display mt-2 block text-[36px] md:text-[44px] leading-[1.05] tracking-[-0.03em] text-[var(--pale)] transition-colors group-hover:text-[var(--lilac)]">
                  {next.title}
                </span>
              </Link>
            )}
          </div>
          <Footer />
        </div>
      </main>
    </>
  );
}
