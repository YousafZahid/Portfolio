"use client";

import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { contact, faq } from "../content";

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
    "w-full rounded-[8px] border border-[var(--line-2)] bg-[var(--bg)] px-3 py-3 text-[15px] text-[var(--text)] placeholder:text-[var(--muted-2)] focus:border-[var(--yellow)] transition-colors";

  return (
    <section id="contact" className="wrap scroll-mt-20 py-24 md:py-32">
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <span className="path">contact</span>
          <h2 data-reveal="head" className="h-sec mt-5 !text-[clamp(44px,6vw,88px)]">
            Say <span className="accent">hello.</span>
          </h2>
        </div>
        <p className="text-[16px] leading-relaxed text-[var(--text-2)] md:col-span-5 md:pb-3">
          I&apos;m open to full-time roles and freelance projects. Tell me what you&apos;re building and where it&apos;s stuck.
        </p>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-12">
        {/* direct */}
        <div data-reveal="rise" className="flex flex-col gap-4 lg:col-span-5">
          <div className="panel rounded-[14px] p-6 md:p-7">
            <span className="kicker">email</span>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <a href={`mailto:${contact.email}`} className="break-all text-[21px] font-semibold tracking-[-0.02em] hover:text-[var(--yellow)] md:text-[24px]">
                {contact.email}
              </a>
              <button type="button" onClick={copy} className="mono rounded-[6px] border border-[var(--line-2)] px-3 py-1.5 text-[12px] hover:border-[var(--muted-2)]">
                {copied ? "copied" : "copy"}
              </button>
            </div>
            <ul className="mt-6 divide-y divide-[var(--line)] text-[14px]">
              {[
                ["phone", contact.phone, `tel:${contact.phone.replace(/\s/g, "")}`],
                ["linkedin", "yousaf-zhd", contact.linkedin],
                ["github", "YousafZahid", contact.github],
                ["cv", "Download PDF", contact.cv],
              ].map(([k, v, href]) => (
                <li key={k} className="flex items-center justify-between py-3">
                  <span className="mono text-[12px] text-[var(--muted)]">{k}</span>
                  <a
                    href={href}
                    className="link-u font-medium"
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...(k === "cv" ? { download: true } : {})}
                  >
                    {v}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel rounded-[14px] p-6 md:p-7">
            <h3 className="h-card text-[20px]">Before you write</h3>
            <div className="mt-3 divide-y divide-[var(--line)]">
              {faq.map((f) => (
                <details key={f.q} className="group py-3.5">
                  <summary className="flex items-center justify-between gap-4 text-[15px] font-medium">
                    {f.q}
                    <span className="faq-plus mono text-[20px] leading-none text-[var(--yellow)]">+</span>
                  </summary>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--muted)]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* form, in a window like a new message */}
        <form onSubmit={handleSubmit} data-reveal="rise" style={{ ["--r" as string]: 6 }} className="panel overflow-hidden rounded-[14px] lg:col-span-7">
          <div className="flex h-[42px] items-center justify-between border-b border-[var(--line)] bg-[var(--bg-2)] px-4">
            <span className="flex items-center gap-3">
              <span className="win-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="kicker">new message · to {contact.email}</span>
            </span>
            <span className="kicker hidden sm:inline">about 2 minutes</span>
          </div>

          <div className="p-6 md:p-8">
            <fieldset>
              <legend className="text-[14px] font-medium">
                <span className="mono mr-2 text-[12px] text-[var(--yellow)]">01</span>What can I help with?
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    aria-pressed={topic === t}
                    className={`rounded-full border px-4 py-2 text-[13.5px] font-medium transition-colors ${
                      topic === t ? "border-[var(--yellow)] bg-[var(--yellow)] text-[var(--yellow-ink)]" : "border-[var(--line-2)] text-[var(--text-2)] hover:border-[var(--muted-2)]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <input type="hidden" name="topic" value={topic} />
            </fieldset>

            <fieldset className="mt-8 grid gap-4 sm:grid-cols-2">
              <legend className="mb-3 text-[14px] font-medium">
                <span className="mono mr-2 text-[12px] text-[var(--yellow)]">02</span>About you
              </legend>
              <label className="block">
                <span className="mono text-[12px] text-[var(--muted)]">name</span>
                <input name="name" required placeholder="Your name" className={`${field} mt-1`} />
              </label>
              <label className="block">
                <span className="mono text-[12px] text-[var(--muted)]">email</span>
                <input name="email" type="email" required placeholder="you@company.com" className={`${field} mt-1`} />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1 text-[12px] text-[var(--yellow)]" />
              </label>
            </fieldset>

            <fieldset className="mt-8">
              <legend className="mb-3 text-[14px] font-medium">
                <span className="mono mr-2 text-[12px] text-[var(--yellow)]">03</span>Your project or role
              </legend>
              <textarea name="message" required rows={5} placeholder="What you're building, what you need, and when." className={`${field} resize-none`} />
              <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-1 text-[12px] text-[var(--yellow)]" />
            </fieldset>

            <button type="submit" disabled={state.submitting} className="btn-y mt-8 w-full disabled:opacity-60">
              {state.submitting ? "Sending" : "Send message"}
            </button>
            {state.succeeded && (
              <p className="mt-4 rounded-[8px] bg-[var(--ok-bg)] p-3 text-center text-[14px] text-[var(--ok)]">Thanks. I&apos;ll reply soon.</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
