"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects, type Project } from "../data/projects";
import ProjectPlaceholder from "../components/ProjectPlaceholder";
import Footer from "../home/Footer";

const filters = [
  { id: "all", label: "All" },
  { id: "selected", label: "Selected" },
  { id: "earlier", label: "Earlier and smaller" },
] as const;

function Thumb({ p }: { p: Project }) {
  if (p.image) {
    return <Image src={p.image} alt={`${p.title} screenshot`} fill sizes="(min-width: 768px) 46vw, 100vw" className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.03]" />;
  }
  if (p.placeholder) return <ProjectPlaceholder kind={p.placeholder} />;
  // no picture: a poster with the name, so the grid has no holes
  return (
    <div className="ink-field flex h-full w-full flex-col justify-between p-5 md:p-7">
      <span className="text-[12px] text-[#a9a9a4]">{p.category}</span>
      <span className="display text-[44px] md:text-[64px] leading-[0.88]">{p.title}</span>
    </div>
  );
}

export default function ProjectsPage() {
  const [f, setF] = useState<(typeof filters)[number]["id"]>("all");
  const list = projects.filter((p) => (f === "all" ? true : f === "selected" ? p.featured : !p.featured));

  return (
    <>
      <main className="wrap pt-28 md:pt-32 pb-24 md:pb-36">
        <h1 className="display text-[24vw] md:text-[15vw] xl:text-[216px] fade-in">Work archive</h1>
        <div className="mt-4 grid gap-4 md:grid-cols-12">
          <p className="md:col-span-5 md:col-start-5 text-[15px] leading-relaxed text-[var(--muted)]">
            Client products, earlier jobs and university projects. Each card says what I did on it.
          </p>
          <p className="md:col-span-3 md:text-right text-[12px] text-[var(--muted-2)]">{projects.length} projects</p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-2 border-y border-[var(--line)] py-4" role="tablist" aria-label="Filter">
          {filters.map((x) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={f === x.id}
              onClick={() => setF(x.id)}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                f === x.id ? "bg-[var(--ink)] text-[var(--paper)]" : "border border-[var(--line-strong)] hover:border-[var(--ink)]"
              }`}
            >
              {x.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {list.map((p, i) => {
            const href = p.slug ? `/projects/${p.slug}` : p.url;
            const inner = (
              <>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-[var(--paper-3)]">
                  <Thumb p={p} />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4 text-[13px]">
                  <span>
                    <span className="tag mr-2">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-medium">{p.title}</span>
                  </span>
                  <span className="text-right text-[var(--muted)]">{p.category}</span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted)]">{p.description}</p>
              </>
            );
            return href ? (
              <Link key={p.title} href={href} className="group block" {...(p.slug ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                {inner}
              </Link>
            ) : (
              <div key={p.title} className="group">{inner}</div>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
