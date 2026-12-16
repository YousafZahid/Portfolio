"use client";
import Section from "./components/Section";
import { motion } from "framer-motion";

const skillGroups = [
  { title: "Languages", skills: ["Python", "TypeScript", "JavaScript", "SQL", "PHP"] },
  { title: "Frontend", skills: ["React", "Next.js", "React Native (Expo)", "Tailwind CSS"] },
  { title: "Backend", skills: ["Django (DRF)", "FastAPI", "Flask", "Node.js", "REST APIs", "WebSockets", "Background workers"] },
  { title: "Databases", skills: ["PostgreSQL", "MySQL / MariaDB", "TimescaleDB", "MongoDB", "Redis", "Supabase", "Prisma", "Drizzle"] },
  { title: "Cloud & DevOps", skills: ["AWS", "GCP", "Docker", "GitHub Actions", "Vercel", "Railway", "Nginx", "Linux"] },
  { title: "AI", skills: ["OpenAI", "Claude", "Gemini", "Groq", "Deepgram", "ElevenLabs", "Google Vision", "LLM agents", "OCR"] },
  { title: "Integrations", skills: ["Stripe", "Paddle", "SafePay", "Telnyx", "LiveKit", "YouTube, TikTok and Instagram APIs"] },
  { title: "Testing & monitoring", skills: ["Unit tests", "Playwright", "Sentry", "PostHog"] },
  { title: "AI dev tools", skills: ["Claude Code", "Codex", "Cursor"] },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function SkillsSection() {
  return (
    <Section id="skills" title="Skills & Tools" kicker="Toolbox" customClass="max-w-5xl">
      <div className="space-y-8">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.05, ease }}
            className="grid md:grid-cols-4 gap-4 border-b border-[var(--border)] pb-8 last:border-0"
          >
            <div className="font-display text-sm font-semibold text-[var(--muted-2)] uppercase tracking-wider pt-1">
              {group.title}
            </div>
            <div className="md:col-span-3 flex flex-wrap gap-2.5">
              {group.skills.map((s) => (
                <span key={s} className="chip">{s}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
