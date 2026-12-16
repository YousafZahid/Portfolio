"use client";

import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { contact, faq } from "../content";
import { Arrow, Lines } from "../components/ui";
import LocalTime from "../components/LocalTime";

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

  const field =
    "w-full bg-[#121212] px-4 py-3.5 text-[14px] text-white placeholder:text-white/30 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] focus:shadow-[inset_0_0_0_1px_#daff00] focus:outline-none transition-shadow";

  return (
    <section id="contact" className="ground scroll-mt-20 py-24 md:py-36" aria-labelledby="contact-h">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <Lines
            id="contact-h"
            className="text-[12vw] md:col-span-7 md:text-[56px] tracking-[-0.045em]"
            lines={[{ text: "Say" }, { text: <span className="lime">hello.</span>, indent: "pl-[14%]" }]}
          />
          <div className="md:col-span-4 md:col-start-9 md:pb-4" data-reveal="rise">
            <p className="mono text-[13px] md:text-[15px] leading-[1.55] text-white/85">
              I&apos;m open to full-time roles and freelance projects. Tell me what you&apos;re building and where it&apos;s stuck.
            </p>
            <p className="mono mt-4 text-[13px] text-[var(--muted)]">
              Lahore, Pakistan. Local time <span className="lime"><LocalTime variant="inline" /></span>
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:mt-20 lg:grid-cols-12">
          {/* direct */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div data-reveal="panel" className="panel cut p-6 md:p-9">
              <span className="mono text-[13px] text-[var(--muted)]">Email</span>
              <a href={`mailto:${contact.email}`} className="display mt-2 block break-all text-[8.4vw] sm:text-[26px] md:text-[32px] leading-[0.92] hover:text-[var(--lime)]">
                {contact.email}
              </a>
              <button
                type="button"
                onClick={copy}
                className="mono mt-4 bg-[var(--btn)] px-3 py-2 text-[13px] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] hover:bg-[var(--lime)] hover:text-black"
              >
                {copied ? "Copied" : "Copy address"}
              </button>
              <ul className="mono mt-8 text-[13px]">
                {[
                  ["Phone", contact.phone, `tel:${contact.phone.replace(/\s/g, "")}`],
                  ["LinkedIn", "yousaf-zhd", contact.linkedin],
                  ["GitHub", "YousafZahid", contact.github],
                  ["CV", "Download PDF", contact.cv],
                ].map(([k, v, href]) => (
                  <li key={k} className="flex items-center justify-between border-t border-white/10 py-3">
                    <span className="text-[var(--muted)]">{k}</span>
                    <a
                      href={href}
                      className="flex items-center gap-2 text-white hover:text-[var(--lime)]"
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      {...(k === "CV" ? { download: true } : {})}
                    >
                      {v}
                      <Arrow className="text-[var(--lime)]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6">
              <h3 className="display text-[30px] md:text-[36px]">
                Before you <span className="lime">write</span>
              </h3>
              <div className="mt-5 flex flex-col gap-2">
                {faq.map((f) => (
                  <details key={f.q} name="faq" className="bg-white/[0.04]">
                    <summary className="flex items-center justify-between gap-4 py-2 pl-5 pr-2 text-[15px] font-medium">
                      {f.q}
                      <span className="acc-btn grid h-10 w-10 shrink-0 place-items-center bg-white/10">
                        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                          <path d="M2 8h12" stroke="currentColor" strokeWidth="1.6" />
                          <path className="v" d="M8 2v12" stroke="currentColor" strokeWidth="1.6" />
                        </svg>
                      </span>
                    </summary>
                    <p className="acc-body mono px-5 pb-5 text-[13px] leading-[1.6] text-white/75">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* form */}
          <form onSubmit={handleSubmit} data-reveal="panel" style={{ ["--r" as string]: 6 }} className="hatch cut border border-white/[0.06] p-6 md:p-10 lg:col-span-7">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="display text-[24px] sm:text-[30px] md:text-[36px]">Start a conversation</h3>
              <span className="mono hidden text-[13px] text-[var(--muted)] sm:inline">About 2 minutes</span>
            </div>

            <fieldset className="mt-8">
              <legend className="mono text-[13px]">
                <span className="mr-2 text-[var(--lime)]">01</span>What can I help with?
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    aria-pressed={topic === t}
                    className={`mono px-4 py-2.5 text-[13px] transition-colors ${
                      topic === t ? "bg-[var(--lime)] text-black" : "bg-[var(--btn)] text-white hover:bg-[#363636]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <input type="hidden" name="topic" value={topic} />
            </fieldset>

            <fieldset className="mt-8 grid gap-4 sm:grid-cols-2">
              <legend className="mono mb-3 text-[13px]">
                <span className="mr-2 text-[var(--lime)]">02</span>About you
              </legend>
              <label className="block">
                <span className="mono text-[12px] text-[var(--muted)]">Name</span>
                <input name="name" required placeholder="Your name" className={`${field} mt-1`} />
              </label>
              <label className="block">
                <span className="mono text-[12px] text-[var(--muted)]">Email</span>
                <input name="email" type="email" required placeholder="you@company.com" className={`${field} mt-1`} />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1 text-[13px] text-[var(--lime)]" />
              </label>
            </fieldset>

            <fieldset className="mt-8">
              <legend className="mono mb-3 text-[13px]">
                <span className="mr-2 text-[var(--lime)]">03</span>Your project or role
              </legend>
              <textarea name="message" required rows={6} placeholder="What you're building, what you need, and when." className={`${field} resize-none`} />
              <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-1 text-[13px] text-[var(--lime)]" />
            </fieldset>

            <button type="submit" disabled={state.submitting} className="btn btn-lime mt-8 w-full justify-between disabled:opacity-60">
              <span>{state.submitting ? "Sending" : "Send message"}</span>
              <span className="sq">
                <Arrow />
              </span>
            </button>
            {state.succeeded && <p className="mono mt-4 bg-[var(--lime-deep)] p-3 text-center text-[13px] text-[var(--lime)]">Thanks. I&apos;ll reply soon.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
