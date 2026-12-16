"use client";

import Link from "next/link";
import { useState } from "react";
import { projects, type Project } from "../data/projects";
import ProjectPlaceholder from "../components/ProjectPlaceholder";
import { Arrow, Lines, Shot } from "../components/ui";
import Footer from "../home/Footer";

const filters = [
  { id: "all", label: "All" },
  { id: "selected", label: "Selected" },
  { id: "earlier", label: "Earlier and smaller" },
] as const;

function Thumb({ p }: { p: Project }) {
  if (p.image) return <Shot src={p.image} alt={`${p.title} screenshot`} sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw" className="h-full w-full" />;
  if (p.placeholder)
    return (
      <div className="absolute inset-0">
        <ProjectPlaceholder kind={p.placeholder} />
      </div>
    );
  // no picture: a poster with the name, so the grid has no holes
  return (
    <div className="panel absolute inset-0 flex flex-col justify-between p-5 md:p-6">
      <span className="mono text-[13px] text-[var(--muted)]">{p.category}</span>
      <span className="display text-[30px] md:text-[36px] leading-[0.86] group-hover:text-[var(--lime)]">{p.title}</span>
    </div>
  );
}

export default function ProjectsPage() {
  const [f, setF] = useState<(typeof filters)[number]["id"]>("all");
  const list = projects.filter((p) => (f === "all" ? true : f === "selected" ? p.featured : !p.featured));

  return (
    <>
      <main className="page-in">
        <section className="field-dark relative overflow-hidden pt-32 pb-14 md:pt-44 md:pb-20">
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[26.5%] hidden w-px bg-white/[0.07] md:block" />
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[74.5%] hidden w-px bg-white/[0.07] md:block" />
          <div className="wrap relative grid gap-8 md:grid-cols-12 md:items-end">
            <Lines
              as="h1"
              className="text-[11vw] md:col-span-8 md:text-[56px] tracking-[-0.045em]"
              lines={[{ text: "Work" }, { text: <span className="lime">archive.</span>, indent: "pl-[10%]" }]}
            />
            <div className="mono text-[13px] md:col-span-4 md:text-[15px] leading-[1.55] text-white/85">
              <p>Client products, earlier jobs and university projects. Each card says what I did on it.</p>
              <p className="mt-4 text-[var(--lime)]">{String(projects.length).padStart(2, "0")} projects</p>
            </div>
          </div>
        </section>

        <section className="hatch pb-24 md:pb-36">
          <div className="wrap">
            <div className="flex flex-wrap items-center gap-2 border-b border-white/10 py-5" role="tablist" aria-label="Filter">
              {filters.map((x) => (
                <button
                  key={x.id}
                  role="tab"
                  aria-selected={f === x.id}
                  onClick={() => setF(x.id)}
                  className={`mono px-4 py-2.5 text-[13px] md:text-[13px] transition-colors ${
                    f === x.id ? "bg-[var(--lime)] text-black" : "bg-[var(--btn)] text-white hover:bg-[#363636]"
                  }`}
                >
                  {x.label}
                </button>
              ))}
            </div>

            <div className="mt-10 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p, i) => {
                const href = p.slug ? `/projects/${p.slug}` : p.url;
                const inner = (
                  <>
                    <div className="mb-3 flex items-baseline justify-between gap-3">
                      <span className="mono text-[13px] font-medium text-white group-hover:text-[var(--lime)]">{p.title}</span>
                      <span className="mono text-[13px] text-[var(--muted)]">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="cut relative aspect-[16/11] overflow-hidden">
                      <Thumb p={p} />
                      {href && (
                        <span className="absolute right-3 bottom-3 grid h-9 w-9 place-items-center bg-[var(--lime)] text-black opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <Arrow />
                        </span>
                      )}
                    </div>
                    <p className="mono mt-3 text-[13px] text-[var(--lime)]">{p.category}</p>
                    <p className="mt-2 text-[14px] leading-relaxed text-white/70">{p.description}</p>
                  </>
                );
                return href ? (
                  <Link key={p.title} href={href} className="group block" {...(p.slug ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                    {inner}
                  </Link>
                ) : (
                  <div key={p.title} className="group">
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
