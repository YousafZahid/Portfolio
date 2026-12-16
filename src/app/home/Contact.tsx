"use client";

import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { contact, faq } from "../content";

// The reference's contact list (big tight rows, the first on a lilac band) and its closing dialog window,
// turned into the form: a small app window, since what he makes is software.

const topics = ["Full-time role", "Freelance project", "Contract", "Something else"];

export default function Contact() {
  const [state, handleSubmit] = useForm("xyzpleda");
  const [topic, setTopic] = useState(topics[0]);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked; the mailto link still works */
    }
  };

  const rows: { label: string; href: string; ext?: boolean; dl?: boolean }[] = [
    { label: "Email me", href: `mailto:${contact.email}` },
    { label: "LinkedIn", href: contact.linkedin, ext: true },
    { label: "GitHub", href: contact.github, ext: true },
    { label: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    { label: "Download CV", href: contact.cv, dl: true },
  ];

  const field =
    "w-full rounded-[3px] border border-[var(--hair-ink)] bg-white px-3 py-2.5 text-[14px] text-[var(--ink)] placeholder:text-[#8b8fb0] shadow-[inset_0_1px_2px_rgba(14,11,46,0.12)] focus:border-[var(--ink)] transition-colors";

  return (
    <section id="contact" className="wrap scroll-mt-16 pt-24 md:pt-32">
      <div className="h-row">
        <h2 className="h-sec">Say hello</h2>
        <span className="label">Lahore, Pakistan. UTC+5.</span>
      </div>
      <div className="frame px-2 pb-2 pt-4 md:px-3 md:pb-3 md:pt-6">
        <nav className="bars" aria-label="Ways to reach me">
          {rows.map((r, i) => (
            <a
              key={r.label}
              href={r.href}
              data-first={i === 0 ? "" : undefined}
              {...(r.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              {...(r.dl ? { download: true } : {})}
              className="bar-row display block border-t border-[var(--hair)] py-2.5 text-center text-[26px] md:text-[34px] leading-[1.15] tracking-[-0.03em] text-[var(--pale)] last:border-b"
            >
              <span>{r.label}</span>
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap items-center justify-center gap-3 py-5 text-[14px]">
          <span className="text-[var(--pale-2)]">{contact.email}</span>
          <button type="button" onClick={copy} className="rounded-full border border-[var(--hair)] px-3 py-1 text-[12px] font-medium hover:bg-white/5">
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="field grid gap-6 rounded-[6px] p-4 md:grid-cols-12 md:gap-8 md:p-10">
          {/* the form as a small app window */}
          <form onSubmit={handleSubmit} data-reveal="rise" className="md:col-span-7 overflow-hidden rounded-[6px] bg-[#dfe4f6] shadow-[0_30px_60px_-30px_rgba(14,11,46,0.55),0_0_0_1px_rgba(14,11,46,0.18)]">
            <div className="flex items-center justify-between bg-[var(--ink)] px-4 py-2.5 text-[14px] font-medium text-white">
              <span>Why scroll further? Tell me what you&apos;re building.</span>
              <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-[3px] bg-white/15 text-[11px]">×</span>
            </div>
            <div className="p-4 md:p-6 text-[var(--ink)]">
              <fieldset>
                <legend className="text-[12px] font-semibold">What can I help with?</legend>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {topics.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      aria-pressed={topic === t}
                      className={`rounded-[3px] border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                        topic === t ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--hair-ink)] bg-white hover:border-[var(--ink)]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <input type="hidden" name="topic" value={topic} />
              </fieldset>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[12px] font-semibold">Name</span>
                  <input name="name" required placeholder="Your name" className={`${field} mt-1`} />
                </label>
                <label className="block">
                  <span className="text-[12px] font-semibold">Email</span>
                  <input name="email" type="email" required placeholder="you@company.com" className={`${field} mt-1`} />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1 text-[12px] text-red-700" />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="text-[12px] font-semibold">Your project or role</span>
                <textarea name="message" required rows={4} placeholder="What you're building, what you need, and when." className={`${field} mt-1 resize-none`} />
                <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-1 text-[12px] text-red-700" />
              </label>
              <div className="mt-5 flex items-center justify-between gap-4">
                <span className="text-[12px] text-[var(--ink-muted)]">About 2 minutes</span>
                <button type="submit" disabled={state.submitting} className="btn-ink !h-10 min-w-[120px] disabled:opacity-60">
                  {state.submitting ? "Sending" : "Send"}
                </button>
              </div>
              {state.succeeded && <p className="mt-4 rounded-[3px] bg-white p-3 text-center text-[14px]">Thanks. I&apos;ll reply soon.</p>}
            </div>
          </form>

          {/* before you write */}
          <div className="md:col-span-5 text-[var(--ink)]">
            <h3 className="display text-[26px] md:text-[28px] tracking-[-0.03em]">Before you write</h3>
            <div className="mt-4 border-t border-[var(--hair-ink)]">
              {faq.map((f) => (
                <details key={f.q} className="border-b border-[var(--hair-ink)] py-4" open={f === faq[0]}>
                  <summary className="flex items-center justify-between gap-4 text-[15px] font-semibold">
                    {f.q}
                    <span className="faq-plus text-[22px] leading-none">+</span>
                  </summary>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-muted)]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
