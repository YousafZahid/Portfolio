"use client";

import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { contact, faq } from "../content";
import { Words } from "../components/Words";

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
    "w-full rounded-[4px] border border-[var(--line-strong)] bg-transparent px-3 py-3 text-[14px] placeholder:text-[var(--muted-2)] focus:border-[var(--ink)] transition-colors";

  return (
    <section id="contact" className="wrap scroll-mt-20 py-24 md:py-36">
      <h2 data-reveal="words" className="display text-[26vw] md:text-[15vw] xl:text-[216px]">
        <Words text="Say hello" />
      </h2>
      <div className="mt-4 grid gap-4 md:grid-cols-12">
        <p className="md:col-span-5 md:col-start-5 text-[15px] leading-relaxed text-[var(--muted)]">
          I&apos;m open to full-time roles and freelance projects. Tell me what you&apos;re building and where it&apos;s stuck.
        </p>
        <p className="md:col-span-3 md:text-right text-[12px] text-[var(--muted-2)]">Lahore, Pakistan. UTC+5.</p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        {/* direct */}
        <div data-reveal="rise" className="lg:col-span-5 flex flex-col gap-6">
          <div className="rounded-[6px] bg-[var(--paper-2)] p-6 md:p-8">
            <span className="tag">(email)</span>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <a href={`mailto:${contact.email}`} className="text-[20px] md:text-[24px] font-semibold tracking-tight break-all">
                {contact.email}
              </a>
              <button type="button" onClick={copy} className="rounded-[4px] border border-[var(--line-strong)] px-3 py-1.5 text-[12px] font-medium hover:bg-black/5">
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <ul className="mt-8 divide-y divide-[var(--line)] text-[14px]">
              {[
                ["Phone", contact.phone, `tel:${contact.phone.replace(/\s/g, "")}`],
                ["LinkedIn", "yousaf-zhd", contact.linkedin],
                ["GitHub", "YousafZahid", contact.github],
                ["CV", "Download PDF", contact.cv],
              ].map(([k, v, href]) => (
                <li key={k} className="flex items-center justify-between py-3">
                  <span className="text-[var(--muted)]">{k}</span>
                  <a href={href} className="link-u font-medium" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(k === "CV" ? { download: true } : {})}>
                    {v}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* before you write */}
          <div>
            <h3 className="display text-[44px] md:text-[56px]">Before you write</h3>
            <div className="mt-4 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {faq.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="flex items-center justify-between gap-4 text-[15px] font-medium">
                    {f.q}
                    <span className="faq-plus text-[22px] leading-none text-[var(--orange)]">+</span>
                  </summary>
                  <p className="mt-3 text-[14px] leading-relaxed text-[var(--muted)]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* form */}
        <form onSubmit={handleSubmit} data-reveal="rise" style={{ ["--r" as string]: 6 }} className="lg:col-span-7 rounded-[6px] bg-[#f7f7f5] p-6 md:p-10 shadow-[0_1px_0_var(--line)]">
          <div className="flex items-baseline justify-between">
            <h3 className="display text-[40px] md:text-[52px]">Start a conversation</h3>
            <span className="tag hidden sm:inline">(about 2 minutes)</span>
          </div>

          <fieldset className="mt-8">
            <legend className="text-[13px] font-medium"><span className="text-[var(--orange)] mr-2">01</span>What can I help with?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {topics.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  aria-pressed={topic === t}
                  className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                    topic === t ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]" : "border-[var(--line-strong)] hover:border-[var(--ink)]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <input type="hidden" name="topic" value={topic} />
          </fieldset>

          <fieldset className="mt-8 grid gap-4 sm:grid-cols-2">
            <legend className="mb-3 text-[13px] font-medium"><span className="text-[var(--orange)] mr-2">02</span>About you</legend>
            <label className="block">
              <span className="text-[12px] text-[var(--muted)]">Name</span>
              <input name="name" required placeholder="Your name" className={`${field} mt-1`} />
            </label>
            <label className="block">
              <span className="text-[12px] text-[var(--muted)]">Email</span>
              <input name="email" type="email" required placeholder="you@company.com" className={`${field} mt-1`} />
              <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1 text-[12px] text-[var(--orange)]" />
            </label>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="mb-3 text-[13px] font-medium"><span className="text-[var(--orange)] mr-2">03</span>Your project or role</legend>
            <textarea name="message" required rows={5} placeholder="What you're building, what you need, and when." className={`${field} resize-none`} />
            <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-1 text-[12px] text-[var(--orange)]" />
          </fieldset>

          <button type="submit" disabled={state.submitting} className="btn-ink mt-8 w-full justify-center disabled:opacity-60">
            {state.submitting ? "Sending" : "Send message"}
          </button>
          {state.succeeded && (
            <p className="mt-4 rounded-[4px] bg-[var(--paper-2)] p-3 text-center text-[14px]">Thanks. I&apos;ll reply soon.</p>
          )}
        </form>
      </div>
    </section>
  );
}
