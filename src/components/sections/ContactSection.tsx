"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionFrame, SectionHeader } from "@/components/layout/SectionFrame";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data.error ?? "Unable to send message right now.");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. You can also reach out directly via email below.");
    }
  }

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject || `Portfolio Inquiry from ${name || "Visitor"}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <SectionFrame id="contact">
      <SectionHeader
        eyebrow="08 / Resumes & Contact"
        title="View Resumes or Start a Conversation"
        description="Available for software engineering, full-stack development, and applied AI/ML opportunities."
      />

      {/* Three Separate Resume Cards / Direct Google Drive Buttons */}
      <div data-reveal className="mb-10 grid grid-cols-1 md:grid-cols-3 gap-4">
        {PROFILE.resumes.map((res) => {
          const badgeStyle =
            res.accent === "violet"
              ? "bg-violet-500/15 border-violet-400/35 text-violet-400"
              : res.accent === "cyan"
              ? "bg-cyan-500/15 border-cyan-400/35 text-cyan-400"
              : "bg-blue-500/15 border-blue-400/35 text-blue-400";
          const btnStyle =
            res.accent === "violet"
              ? "from-violet-600 to-fuchsia-600 shadow-violet-600/20"
              : res.accent === "cyan"
              ? "from-cyan-600 to-blue-600 shadow-cyan-600/20"
              : "from-blue-600 to-violet-600 shadow-blue-600/20";

          return (
            <a
              key={res.id}
              href={res.viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group glass-panel rounded-2xl p-5 flex flex-col justify-between gap-4 hover:-translate-y-1 hover:border-[var(--border-strong)] transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 ${badgeStyle}`}
                  >
                    <FileText className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-base font-semibold text-[var(--text-primary)] truncate">
                      {res.label}
                    </div>
                    <div className="font-mono text-[11px] text-[var(--text-muted)] truncate">
                      {res.fileName}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </div>

              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {res.focus}
              </p>

              <span
                className={`inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r ${btnStyle} px-4 py-2.5 text-xs font-semibold text-white shadow-md group-hover:brightness-110 transition-all`}
              >
                <FileText className="h-3.5 w-3.5" />
                {res.shortLabel}
              </span>
            </a>
          );
        })}
      </div>

      {/* Contact Form + Direct Channels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div data-reveal className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8">
          {status === "sent" ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="h-14 w-14 rounded-full bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center mb-4">
                <CheckCircle2 className="h-7 w-7 text-emerald-400" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                Message Validated &amp; Ready
              </h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)] max-w-md leading-relaxed">
                Thank you, {name}. Your inquiry has been logged—you can also open your mail client directly to send a copy straight to{" "}
                <span className="text-[var(--accent-blue)]">{PROFILE.email}</span>.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-xs font-semibold text-white"
                >
                  <Mail className="h-4 w-4" />
                  Send via Email Client
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setName("");
                    setEmail("");
                    setSubject("");
                    setMessage("");
                  }}
                  className="rounded-full border border-[var(--border-subtle)] px-5 py-2.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono text-[var(--text-muted)] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--accent-blue)]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono text-[var(--text-muted)] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--accent-blue)]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-mono text-[var(--text-muted)] mb-1.5">
                  Subject (Optional)
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="SDE Internship / Full-Stack or AI Engineering Role"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--accent-blue)]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono text-[var(--text-muted)] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your engineering team, product, or role..."
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--accent-blue)] resize-none"
                />
              </div>

              {status === "error" && (
                <p className="text-xs font-mono text-rose-400">{errorMsg}</p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white hover:brightness-110 transition-all disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 py-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[var(--accent-blue)]" />
                  Open Email App
                </a>
              </div>
            </form>
          )}
        </div>

        <div data-reveal className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400">
              Direct Channels
            </div>
            <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)] mt-2">
              Connect With Rishikesh
            </h3>
            <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
              Open to software development roles, full-stack engineering projects, and applied AI/computer vision opportunities.
            </p>
          </div>

          <div className="mt-6 space-y-3.5 text-sm">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5 truncate">
                <Mail className="h-4 w-4 text-cyan-400 shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60 shrink-0" />
            </a>
            <a
              href="https://www.linkedin.com/in/rishikesh-gopal"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5 truncate">
                <Linkedin className="h-4 w-4 text-violet-400 shrink-0" />
                <span className="truncate">linkedin.com/in/rishikesh-gopal</span>
              </span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60 shrink-0" />
            </a>
            <a
              href="https://github.com/rishi12145"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5 truncate">
                <Github className="h-4 w-4 text-blue-400 shrink-0" />
                <span className="truncate">github.com/rishi12145</span>
              </span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60 shrink-0" />
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                {PROFILE.phone}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)]">
                <MapPin className="h-3 w-3" /> India
              </span>
            </a>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
