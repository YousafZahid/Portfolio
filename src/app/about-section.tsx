"use client";
import Section from "./components/Section";
import { motion } from "framer-motion";

const highlights = [
  {
    title: "Products on my own",
    description:
      "Sole developer of HullaWave, Kahlo, ilmVault for Institutions and Rislix. I own the database, the API, the UI and the deploy.",
  },
  {
    title: "Payments and data",
    description:
      "Stripe, Paddle, SafePay and Dodo billing in several currencies, and a 9.5M-profile data platform on PostgreSQL.",
  },
  {
    title: "AI in production",
    description:
      "Clip planning, narrated video, document translation, study agents and lead scoring, on OpenAI, Claude, Gemini and Groq.",
  },
  {
    title: "AI-assisted workflow",
    description:
      "I pick up a new codebase fast and start shipping within days, and I build with Claude Code and coding agents every day.",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function AboutSection() {
  return (
    <Section id="about" title="About" kicker="Who I am" customClass="max-w-5xl">
      <div className="grid lg:grid-cols-5 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease }}
          className="lg:col-span-2"
        >
          <p className="text-lg text-[var(--text)] leading-relaxed">
            I&apos;m a full stack developer with 2+ years of building and running production
            software for remote clients.
          </p>
          <p className="mt-4 text-[var(--muted)] leading-relaxed">
            I build AI video apps, a translation platform, a compliance platform, learning tools and
            lead engines. Before that I built a real-estate marketplace and a 9.5M-profile data
            platform. I care about shipping things that work and keep working.
          </p>
        </motion.div>

        <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease }}
              className="card p-6"
            >
              <h3 className="font-display text-lg font-semibold text-white mb-2">{h.title}</h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{h.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
