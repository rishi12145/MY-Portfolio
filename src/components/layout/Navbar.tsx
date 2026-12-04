"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FileText, Github, Linkedin, Mail, Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { type SkyMode, useTheme } from "@/providers/ThemeProvider";
import { PROFILE } from "@/data/profile";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Publications" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, skyMode, toggleTheme, setSkyMode } = useTheme();
  const activeId = useScrollSpy(["hero", ...NAV_LINKS.map((l) => l.id)], 160);

  const skyOptions: { id: SkyMode; label: string; dot: string }[] = [
    { id: "night", label: "Night", dot: "bg-slate-200" },
    { id: "purple-pink", label: "Nebula", dot: "bg-pink-400" },
    { id: "aurora", label: "Aurora", dot: "bg-lime-400" },
  ];

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setProgress(Math.min(Math.max(y / maxScroll, 0), 1));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? "py-3 glass-panel border-x-0 border-t-0"
            : "py-5 bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <a
            href="#hero"
            className="flex items-center gap-2.5 group focus:outline-none shrink-0"
          >
            <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-xs font-mono font-bold text-white shadow-sm shrink-0">
              RG
            </span>
            <span className="font-display font-semibold tracking-tight text-sm sm:text-base text-[var(--text-primary)] whitespace-nowrap">
              Rishikesh Gopal
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-2.5 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap ${
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-blue-500/15 border border-blue-400/30 -z-10"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {/* Sky Mode Switcher: Night Sky, Purple-Pink Sky, North Pole Aurora */}
            <div
              className="hidden sm:flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-1"
              role="group"
              aria-label="Sky Atmosphere Mode"
            >
              {skyOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSkyMode(opt.id)}
                  title={`${opt.label} Sky`}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-mono transition-colors cursor-pointer ${
                    skyMode === opt.id
                      ? "bg-white/12 text-[var(--text-primary)] border border-white/20"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${opt.dot}`} />
                  <span className="hidden xl:inline">{opt.label}</span>
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-1.5 mr-1">
              <a
                href="https://github.com/rishi12145"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub — github.com/rishi12145"
                className="h-9 w-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/rishikesh-gopal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn — linkedin.com/in/rishikesh-gopal"
                className="h-9 w-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:rishikeshgopal2005@gmail.com"
                aria-label="Email"
                title="Email — rishikeshgopal2005@gmail.com"
                className="h-9 w-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="h-9 w-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <div
              className="hidden sm:flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-1 shrink-0"
              role="group"
              aria-label="Resume Downloads"
            >
              {PROFILE.resumes.map((res) => (
                <a
                  key={res.id}
                  href={res.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${res.label} — ${res.fileName}`}
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-blue-500/20 hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  <FileText className="h-3 w-3 text-[var(--accent-blue)] shrink-0" />
                  <span>{res.shortLabel}</span>
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              className="lg:hidden h-9 w-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Scroll progress bar */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 transition-[width] duration-75"
          style={{ width: `${progress * 100}%` }}
        />
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed inset-x-4 top-20 z-40 glass-panel rounded-2xl p-5 lg:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeId === item.id
                      ? "bg-blue-500/15 text-[var(--text-primary)] border border-blue-400/25"
                      : "text-[var(--text-secondary)] hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                {PROFILE.resumes.map((res) => (
                  <a
                    key={res.id}
                    href={res.viewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-blue-400/30 bg-blue-500/15 px-3 py-2.5 text-xs font-semibold text-white hover:bg-blue-500/25 transition-colors"
                  >
                    <FileText className="h-3.5 w-3.5 text-[var(--accent-blue)] shrink-0" />
                    {res.label}
                  </a>
                ))}
              </div>

              <div className="mt-2 pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Sky
                </span>
                <div className="flex gap-1.5">
                  {skyOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSkyMode(opt.id)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-mono border cursor-pointer ${
                        skyMode === opt.id
                          ? "border-blue-400/50 bg-blue-500/20 text-white"
                          : "border-[var(--border-subtle)] text-[var(--text-muted)]"
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${opt.dot}`} />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
