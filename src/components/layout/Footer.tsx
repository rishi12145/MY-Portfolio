"use client";

import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-10 px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--text-muted)]">
        <div>
          © {new Date().getFullYear()} {PROFILE.name} — IIIT Vadodara. Built with Next.js, Three.js &amp; R3F.
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {PROFILE.resumes.map((res) => (
            <a
              key={res.id}
              href={res.viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              {res.label}
            </a>
          ))}
          <a
            href="https://github.com/rishi12145"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/rishikesh-gopal"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1.5 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
