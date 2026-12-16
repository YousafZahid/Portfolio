"use client";

import Link from "next/link";
import { useState } from "react";
import { projects, type Project } from "../data/projects";
import BrowserWindow, { addressFor } from "../components/BrowserWindow";
import ProjectPlaceholder from "../components/ProjectPlaceholder";
import Footer from "../home/Footer";

const filters = [
  { id: "all", label: "All" },
  { id: "selected", label: "Selected" },
  { id: "earlier", label: "Earlier and smaller" },
] as const;

function Thumb({ p }: { p: Project }) {
  if (p.image) {
    return (
      <div className="absolute left-[8%] top-[12%] w-[84%] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-2">
        <BrowserWindow src={p.image} url={addressFor(p.url, p.title.toLowerCase())} alt={`${p.title} screenshot`} sizes="(min-width: 768px) 40vw, 84vw" />
      </div>
    );
  }
  if (p.placeholder) return <ProjectPlaceholder kind={p.placeholder} />;
  // no picture: the name set on the field, so the grid has no holes
  return (
    <div className="flex h-full w-full flex-col justify-between p-5 md:p-7">
      <span className="label-ink">{p.category}</span>
      <span className="display text-[32px] md:text-[40px] leading-[1] tracking-[-0.03em]">{p.title}</span>
    </div>
  );
}

export default function ProjectsPage() {
  const [f, setF] = useState<(typeof filters)[number]["id"]>("all");
  const list = projects.filter((p) => (f === "all" ? true : f === "selected" ? p.featured : !p.featured));

  return (
    <>
      <main>
        <section className="field relative overflow-hidden pt-32 pb-16 md:pt-36 md:pb-20">
          <h1 className="wrap display fade-in text-[44px] md:text-[64px] leading-[1] tracking-[-0.04em]">Work archive</h1>
          <div className="wrap mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <p className="measure text-[16px] md:text-[17px] font-medium leading-[1.55]">
              Client products, earlier jobs and university projects. Each card says what I did on it.
            </p>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter">
              {filters.map((x) => (
                <button
                  key={x.id}
                  role="tab"
                  aria-selected={f === x.id}
                  onClick={() => setF(x.id)}
                  className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                    f === x.id ? "bg-[var(--ink)] text-[var(--lilac)]" : "border border-[var(--hair-ink)] hover:border-[var(--ink)]"
                  }`}
                >
                  {x.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="night relative z-10 -mt-6 rounded-t-[24px]">
          <div className="wrap pt-10 md:pt-14">
            <p className="label mb-4">{list.length} projects</p>
            <div className="grid gap-2 md:grid-cols-2">
              {list.map((p, i) => {
                const href = p.slug ? `/projects/${p.slug}` : p.url;
                const inner = (
                  <>
                    <div className="field relative aspect-[16/10] overflow-hidden rounded-[6px]">
                      <Thumb p={p} />
                    </div>
                    <div className="flex items-baseline justify-between gap-4 px-2 pt-3 text-[13px]">
                      <span>
                        <span className="mr-3 font-semibold text-white">{String(i + 1).padStart(2, "0")}</span>
                        <span>{p.title}</span>
                      </span>
                      <span className="text-right text-[var(--pale-2)]">{p.category}</span>
                    </div>
                    <p className="px-2 pt-2 pb-2 text-[14px] leading-relaxed text-[var(--pale-2)]">{p.description}</p>
                  </>
                );
                return href ? (
                  <Link key={p.title} href={href} className="group frame block p-2 md:p-3" {...(p.slug ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                    {inner}
                  </Link>
                ) : (
                  <div key={p.title} className="group frame p-2 md:p-3">{inner}</div>
                );
              })}
            </div>
          </div>
          <Footer />
        </div>
      </main>
    </>
  );
}
