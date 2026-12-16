import { Lines } from "../components/ui";
import { toolbox } from "../content";

// His main stack (Python, React/Next.js, AWS, Docker, CI/CD) glows lime, like the lit tiles in the about panel.
const lead = new Set(["Django", "FastAPI", "Flask", "React", "Next.js", "AWS", "Docker", "GitHub Actions"]);

export default function Toolbox() {
  return (
    <section className="hatch py-24 md:py-36" aria-labelledby="tools-h">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <Lines
            id="tools-h"
            className="text-[10vw] md:col-span-7 md:text-[48px] tracking-[-0.045em]"
            lines={[{ text: "Tools that" }, { text: <>ship <span className="lime">products</span></>, indent: "pl-[12%]" }]}
          />
          <p className="mono text-[13px] md:col-span-4 md:col-start-9 md:text-[14px] leading-[1.55] text-white/70" data-reveal="rise">
            What I ship with, from the database to the payment page. Lit ones are my main stack.
          </p>
        </div>

        <dl className="mt-14 md:mt-20">
          {toolbox.map((g, i) => (
            <div key={g.group} className="relative grid gap-4 py-5 md:grid-cols-12 md:items-center md:py-6">
              <span data-reveal="line" className="absolute inset-x-0 top-0 h-px bg-white/10" />
              <dt className="flex items-baseline gap-4 md:col-span-3">
                <span className="mono text-[13px] text-[var(--lime)]">0{i + 1}</span>
                <span className="display text-[26px] md:text-[30px] leading-[0.9]">{g.group}</span>
              </dt>
              <dd className="flex flex-wrap gap-2 md:col-span-9" data-reveal="rise" style={{ ["--r" as string]: 4 }}>
                {g.items.map((it) => (
                  <span
                    key={it}
                    className={`mono px-3 py-2 text-[13px] md:text-[13px] ${
                      lead.has(it)
                        ? "bg-[#1f2410] text-[var(--lime)] shadow-[inset_0_0_0_1px_rgba(218,255,0,0.35)]"
                        : "bg-[#1c1c1c] text-white/80 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                    }`}
                  >
                    {it}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
