import Link from "next/link";
import Image from "next/image";
import type { Project } from "../data/projects";
import { projects } from "../data/projects";
import { spreads } from "../content";
import ProjectPlaceholder from "./ProjectPlaceholder";
import Footer from "../home/Footer";

export default function CaseStudyView({ project }: { project: Project }) {
  const cs = project.caseStudy!;
  const spread = spreads.find((s) => s.slug === project.slug);
  const base = (project.image ?? "").replace("main.png", "");
  const gallery = project.image ? Array.from({ length: project.galleryCount ?? 0 }, (_, i) => `${base}${i + 1}.png`) : [];
  const withStudy = projects.filter((p) => p.slug && p.caseStudy);
  const next = withStudy[(withStudy.findIndex((p) => p.slug === project.slug) + 1) % withStudy.length];
  const numbers = spread ? [spread.big, ...(spread.second ? [spread.second] : [])] : [];
  const long = project.title.length > 12;

  return (
    <>
      <main className="wrap pt-24 md:pt-28 pb-20">
        <div className="flex items-center justify-between text-[13px]">
          <Link href="/projects" className="link-u font-medium">All work</Link>
          <span className="tag">{project.category}</span>
        </div>

        <h1 className={`display mt-8 fade-in ${long ? "text-[11vw] md:text-[8.4vw] xl:text-[120px]" : "text-[19vw] md:text-[13vw] xl:text-[188px]"}`}>
          {project.title}
        </h1>

        <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end">
          <p className="md:col-span-6 text-[17px] md:text-[19px] font-medium leading-snug">{cs.overview}</p>
          <dl className="md:col-span-5 md:col-start-8 grid grid-cols-2 gap-4 text-[12px]">
            <div>
              <dt className="tag">Role</dt>
              <dd className="mt-1 font-medium leading-snug">{cs.role}</dd>
            </div>
            <div>
              <dt className="tag">Stack</dt>
              <dd className="mt-1 font-medium leading-snug">{project.technologies.slice(0, 5).join(", ")}</dd>
            </div>
          </dl>
        </div>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[4px] bg-[var(--ink)] fade-in" style={{ ["--d" as string]: "200ms" }}>
          {project.image ? (
            <Image src={project.image} alt={`${project.title} screenshot`} fill sizes="100vw" className="object-cover object-left-top" priority />
          ) : project.placeholder ? (
            <ProjectPlaceholder kind={project.placeholder} />
          ) : null}
        </div>

        <section className="mt-16 md:mt-24 grid gap-8 md:grid-cols-12">
          <span className="tag md:col-span-2">(the brief)</span>
          <p data-reveal="rise" className="md:col-span-8 text-[24px] md:text-[36px] font-medium leading-[1.12] tracking-[-0.02em]">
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
          <section className="mt-16 md:mt-20 grid grid-cols-2 gap-6 md:grid-cols-4">
            {numbers.map((n, i) => (
              <div key={n.label} data-reveal="rise" style={{ ["--r" as string]: i * 5 }} className="border-t border-[var(--line-strong)] pt-4">
                <div className={`display text-[64px] md:text-[104px] leading-[0.9] ${i === numbers.length - 1 ? "text-[var(--orange)]" : ""}`}>{n.value}</div>
                <p className="mt-2 text-[13px] leading-snug text-[var(--muted)]">{n.label}</p>
              </div>
            ))}
          </section>
        )}

        <section className="mt-20 md:mt-28 border-t border-[var(--line-strong)] pt-5">
          <h2 className="display text-[56px] md:text-[88px]">What I built</h2>
          <ol className="mt-6">
            {cs.build.map((b, i) => (
              <li key={i} data-reveal="slide" className="grid grid-cols-[56px_1fr] md:grid-cols-12 gap-4 border-t border-[var(--line)] py-5">
                <span className="display text-[36px] leading-[0.9] md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <p className="md:col-span-8 text-[15px] md:text-[17px] leading-relaxed">{b}</p>
              </li>
            ))}
          </ol>
          {spread == null && (
            <p className="mt-8 max-w-[720px] text-[15px] leading-relaxed text-[var(--muted)]">
              <span className="font-medium text-[var(--ink)]">Result. </span>
              {cs.impact}
            </p>
          )}
        </section>

        {gallery.length > 0 && (
          <section className="mt-20 md:mt-28">
            <span className="tag">(more screens)</span>
            <div className={`mt-5 grid gap-6 ${gallery.length > 1 ? "md:grid-cols-2" : ""}`}>
              {gallery.slice(0, gallery.length > 1 && gallery.length % 2 ? gallery.length - 1 : gallery.length).map((src, i) => (
                <a key={src} href={src} target="_blank" rel="noopener noreferrer" data-reveal="rise" style={{ ["--r" as string]: (i % 2) * 6 }} className="relative block aspect-[16/10] overflow-hidden rounded-[4px] bg-[var(--paper-3)]">
                  <Image src={src} alt={`${project.title} screen ${i + 1}`} fill sizes="(min-width: 768px) 46vw, 100vw" className="object-cover object-left-top" />
                </a>
              ))}
            </div>
          </section>
        )}

        {project.url && (
          <div className="mt-14">
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-ink">Visit the live site</a>
          </div>
        )}

        {next && next.slug !== project.slug && (
          <Link href={`/projects/${next.slug}`} className="group mt-24 md:mt-32 block border-t border-[var(--line-strong)] pt-5">
            <span className="tag">(next project)</span>
            <span className="display mt-3 block text-[16vw] md:text-[10vw] xl:text-[144px] transition-colors group-hover:text-[var(--orange)]">{next.title}</span>
          </Link>
        )}
      </main>
      <Footer />
    </>
  );
}
