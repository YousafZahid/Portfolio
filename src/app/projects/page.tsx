"use client";

import Link from "next/link";
import { useState } from "react";
import { projects, type Project } from "../data/projects";
import { TermCard, Win } from "../components/Win";
import Footer from "../home/Footer";

const filters = [
  { id: "all", label: "All" },
  { id: "selected", label: "Selected" },
  { id: "earlier", label: "Earlier and smaller" },
] as const;

function Thumb({ p }: { p: Project }) {
  if (p.image || p.placeholder) {
    return (
      <Win
        url={p.url}
        label={p.title.toLowerCase()}
        image={p.image}
        placeholder={p.placeholder}
        alt={`${p.title} screenshot`}
        sizes="(min-width: 768px) 46vw, 100vw"
        reveal={false}
        className="transition-colors group-hover:border-[var(--line-2)]"
      />
    );
  }
  return <TermCard title={p.title} category={p.category} />;
}

export default function ProjectsPage() {
  const [f, setF] = useState<(typeof filters)[number]["id"]>("all");
  const list = projects.filter((p) => (f === "all" ? true : f === "selected" ? p.featured : !p.featured));

  return (
    <>
      <main className="wrap pt-28 pb-24 md:pt-36 md:pb-32">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <span className="path boot">archive</span>
            <h1 className="h-hero mt-5 !text-[clamp(36px,4.2vw,58px)]">
              <span className="line-mask"><span className="line-in" style={{ ["--d" as string]: "80ms" }}>Everything I&apos;ve</span></span>
              <span className="line-mask"><span className="line-in accent" style={{ ["--d" as string]: "160ms" }}>worked on.</span></span>
            </h1>
          </div>
          <p className="boot text-[15px] leading-relaxed text-[var(--muted)] md:col-span-4 md:pb-3" style={{ ["--d" as string]: "260ms" }}>
            Client products, earlier jobs and university projects. Each card says what I did on it.
          </p>
        </div>

        <div className="boot mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--line)] py-4" style={{ ["--d" as string]: "320ms" }}>
          <div className="flex flex-wrap gap-1 rounded-full border border-[var(--line-2)] p-1" role="tablist" aria-label="Filter">
            {filters.map((x) => (
              <button
                key={x.id}
                role="tab"
                aria-selected={f === x.id}
                onClick={() => setF(x.id)}
                className={`rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                  f === x.id ? "bg-[var(--yellow)] text-[var(--yellow-ink)]" : "text-[var(--text-2)] hover:text-[var(--text)]"
                }`}
              >
                {x.label}
              </button>
            ))}
          </div>
          <span className="kicker">
            {list.length} of {projects.length} projects
          </span>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {list.map((p, i) => {
            const href = p.slug ? `/projects/${p.slug}` : p.url;
            const inner = (
              <>
                <Thumb p={p} />
                <div className="mt-4 flex items-baseline justify-between gap-4 text-[14px]">
                  <span>
                    <span className="mono mr-2 text-[12px] text-[var(--yellow)]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-medium">{p.title}</span>
                  </span>
                  <span className="mono text-right text-[11.5px] text-[var(--muted)]">{p.category}</span>
                </div>
                <p className="mt-2 max-w-[62ch] text-[14px] leading-relaxed text-[var(--muted)]">{p.description}</p>
              </>
            );
            return href ? (
              <Link key={p.title} href={href} data-reveal="rise" style={{ ["--r" as string]: (i % 2) * 6 }} className="lift group" {...(p.slug ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                {inner}
              </Link>
            ) : (
              <div key={p.title} className="group">
                {inner}
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
