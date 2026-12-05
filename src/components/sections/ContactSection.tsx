"use client";

import { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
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
  const [copiedEmail, setCopiedEmail] = useState(false);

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

  const formattedBody = [
    message.trim(),
    name.trim() || email.trim()
      ? `\n\nFrom: ${name.trim() || "Portfolio Visitor"}${email.trim() ? ` (${email.trim()})` : ""}`
      : "",
  ]
    .filter(Boolean)
    .join("");

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}&su=${encodeURIComponent(
    subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const directGmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}`;

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts
    }
  }

  return (
    <SectionFrame id="contact">
      <SectionHeader
        eyebrow="09 / Resume & Contact"
        title="View Resume or Start a Conversation"
        description="Available for software engineering, full-stack development, and applied AI/ML opportunities."
      />

      {/* Single Balanced Resume Card */}
      <div data-reveal className="mb-10 glass-panel rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="h-11 w-11 rounded-2xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center shrink-0">
            <FileText className="h-5 w-5 text-blue-400" />
          </span>
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--accent-blue)]">
              {PROFILE.resume.fileName}
            </div>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              Complete engineering, internship, project, and academic CV on Google Drive.
            </p>
          </div>
        </div>

        <a
          href={PROFILE.resume.viewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white hover:brightness-110 transition-all shrink-0"
        >
          <ExternalLink className="h-4 w-4" />
          View Resume
        </a>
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
                  href={gmailComposeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-xs font-semibold text-white"
                >
                  <Mail className="h-4 w-4" />
                  Send via Gmail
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
                  href={gmailComposeHref}
                  target="_blank"
                  rel="noopener noreferrer"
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
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3.5 text-[var(--text-secondary)] hover:border-[var(--border-strong)] transition-colors">
              <a
                href={directGmailHref}
                target="_blank"
                rel="noopener noreferrer"
                title={`Compose email to ${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 min-w-0 flex-1 hover:text-[var(--text-primary)] transition-colors"
              >
                <Mail className="h-4 w-4 text-cyan-400 shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-60 shrink-0" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title={copiedEmail ? "Copied!" : "Copy email address"}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-2.5 py-1 text-[11px] font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer shrink-0"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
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
