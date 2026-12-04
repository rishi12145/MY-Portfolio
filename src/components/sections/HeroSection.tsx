"use client";

import { motion } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronDown,
  FileText,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-6"
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            {PROFILE.roleTag}
          </motion.div>

          {/* Prominent luxury display typography directly over the full-page cosmic 3D sky */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="font-display font-bold uppercase editorial-gradient-text"
            style={{
              fontSize: "clamp(2.2rem, 5.2vw, 4.65rem)",
              lineHeight: 1.1,
              letterSpacing: "0.035em",
              wordSpacing: "0.1em",
            }}
          >
            RISHIKESH GOPAL
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.12 }}
            className="mt-5 font-display text-[clamp(1.2rem,2.2vw,1.75rem)] font-medium text-[var(--text-primary)] leading-[1.38] max-w-3xl"
          >
            “{PROFILE.headline}”
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.17 }}
            className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed"
          >
            {PROFILE.introduction}
          </motion.p>

          {/* Primary Actions & Three Direct Resume Tracks */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 hover:brightness-110 transition-all"
            >
              Explore Work
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md px-6 py-3.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Three Separate Resume Buttons (AI / ML, SDE, Balanced) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.25 }}
            className="mt-4 flex flex-wrap items-center gap-2.5"
            role="group"
            aria-label="Resume Tracks"
          >
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-muted)] mr-1">
              Resumes:
            </span>
            {PROFILE.resumes.map((res) => {
              const accentClass =
                res.accent === "violet"
                  ? "hover:border-violet-400/55 hover:bg-violet-500/18 text-violet-400"
                  : res.accent === "cyan"
                  ? "hover:border-cyan-400/55 hover:bg-cyan-500/18 text-cyan-400"
                  : "hover:border-blue-400/55 hover:bg-blue-500/18 text-blue-400";
              return (
                <a
                  key={res.id}
                  href={res.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${res.label} — ${res.fileName}`}
                  className={`group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] backdrop-blur-md px-4 py-2 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 ${accentClass}`}
                >
                  <FileText className="h-3.5 w-3.5 shrink-0" />
                  <span className="text-[var(--text-primary)]">{res.label}</span>
                  <ArrowUpRight className="h-3 w-3 text-[var(--text-muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              );
            })}
          </motion.div>

          {/* Direct Starting Social Dock: GitHub, LinkedIn, Email */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.28 }}
            className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl"
          >
            <a
              href="https://github.com/rishi12145"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel rounded-2xl px-4 py-3 flex items-center justify-between gap-2 group hover:border-blue-400/50 transition-all"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="h-8 w-8 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center shrink-0">
                  <Github className="h-4 w-4 text-blue-400" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    GitHub
                  </div>
                  <div className="text-xs font-medium text-[var(--text-primary)] truncate">
                    github.com/rishi12145
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-blue-400 transition-colors shrink-0" />
            </a>

            <a
              href="https://www.linkedin.com/in/rishikesh-gopal"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel rounded-2xl px-4 py-3 flex items-center justify-between gap-2 group hover:border-violet-400/50 transition-all"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="h-8 w-8 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center shrink-0">
                  <Linkedin className="h-4 w-4 text-violet-400" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    LinkedIn
                  </div>
                  <div className="text-xs font-medium text-[var(--text-primary)] truncate">
                    rishikesh-gopal
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-violet-400 transition-colors shrink-0" />
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="glass-panel rounded-2xl px-4 py-3 flex items-center justify-between gap-2 group hover:border-cyan-400/50 transition-all"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="h-8 w-8 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center shrink-0">
                  <Mail className="h-4 w-4 text-cyan-400" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Email
                  </div>
                  <div className="text-xs font-medium text-[var(--text-primary)] truncate">
                    rishikeshgopal2005
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-cyan-400 transition-colors shrink-0" />
            </a>
          </motion.div>

          {/* Verified Key Metrics & All CP Ratings */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-3xl"
          >
            {PROFILE.heroStats.map((stat) => (
              <div
                key={stat.label}
                className="glass-panel rounded-2xl px-4 py-3.5"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  {stat.label}
                </div>
                <div className="font-display text-lg font-semibold text-[var(--text-primary)] mt-0.5">
                  {stat.value}
                </div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5 leading-snug">
                  {stat.detail}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors z-10"
      >
        <span>Scroll through the universe</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
