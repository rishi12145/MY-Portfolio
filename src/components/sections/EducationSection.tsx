"use client";

import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/data/education";
import { SectionFrame, SectionHeader } from "@/components/layout/SectionFrame";

export function EducationSection() {
  return (
    <SectionFrame id="education">
      <SectionHeader
        eyebrow="06 / Education"
        title="Academic Foundation"
      />

      <div data-reveal className="glass-panel rounded-3xl p-6 sm:p-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-blue)] mb-2">
              <GraduationCap className="h-4 w-4" />
              Undergraduate Degree
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              {EDUCATION.institution}
            </h3>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] mt-1">
              {EDUCATION.degree}
            </p>
          </div>

          <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2">
            <span className="rounded-full bg-blue-500/15 border border-blue-400/35 px-3.5 py-1 text-xs font-mono text-[var(--accent-blue)]">
              CPI: {EDUCATION.cpi}
            </span>
            <span className="text-xs font-mono text-[var(--text-muted)]">
              {EDUCATION.period}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5" />
              {EDUCATION.location}
            </span>
          </div>
        </div>

        <div className="mt-6">
          <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-3">
            Verified Core Coursework
          </h4>
          <div className="flex flex-wrap gap-2">
            {EDUCATION.coursework.map((course) => (
              <span
                key={course}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 px-3.5 py-2 text-xs sm:text-sm text-[var(--text-secondary)]"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
