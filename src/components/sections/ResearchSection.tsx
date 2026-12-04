"use client";

import { ArrowUpRight, BookOpen, Microscope, Play } from "lucide-react";
import { PUBLICATIONS, RESEARCH_AREAS } from "@/data/experience";
import { SectionFrame, SectionHeader } from "@/components/layout/SectionFrame";
import type { AnimationModalTarget } from "@/animations/core/AnimationModal";

export function ResearchSection({
  onViewAnimation,
}: {
  onViewAnimation: (target: AnimationModalTarget) => void;
}) {
  return (
    <SectionFrame id="research">
      <SectionHeader
        eyebrow="03 / Publication & Domains"
        title="Peer-Reviewed Publication & Technical Domains"
        description="Published work at ICVGIP 2025 alongside applied engineering domains in satellite InSAR, medical imaging, metric learning, and image forensics."
      />

      {PUBLICATIONS.map((pub) => (
        <div
          key={pub.id}
          data-reveal
          className="glass-panel rounded-3xl p-6 sm:p-8 mb-10 border-[var(--border-strong)] relative overflow-hidden"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-violet-500/15 border border-violet-400/35 px-3 py-1 text-xs font-mono text-violet-300 mb-3">
            <BookOpen className="h-3.5 w-3.5" />
            Published Research • {pub.date}
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
            “{pub.title}”
          </h3>
          <p className="text-sm font-mono text-[var(--accent-blue)] mt-1.5">
            {pub.authors} • {pub.venue} ({pub.location})
          </p>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3 leading-relaxed max-w-4xl">
            {pub.summary}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-mono text-emerald-400">{pub.metrics}</p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onViewAnimation({
                    animationId: pub.animationId,
                    title: pub.title,
                    subtitle: `${pub.venue} • ${pub.date}`,
                    description: pub.summary,
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                View Animation
              </button>
              <a
                href={pub.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-blue-500/12 px-5 py-2.5 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-blue-500/22 transition-colors"
              >
                View Paper Code
                <ArrowUpRight className="h-4 w-4 text-[var(--accent-blue)]" />
              </a>
            </div>
          </div>
        </div>
      ))}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {RESEARCH_AREAS.map((area) => (
          <div
            key={area.id}
            data-reveal
            className="glass-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:border-[var(--border-strong)] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider"
                  style={{ color: area.accent }}
                >
                  <Microscope className="h-3.5 w-3.5" />
                  {area.subtitle}
                </span>
              </div>
              <h4 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                {area.title}
              </h4>
              <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                {area.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {area.methods.map((method) => (
                  <span
                    key={method}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-mono text-[var(--text-muted)]"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() =>
                  onViewAnimation({
                    animationId: area.animationId,
                    title: area.title,
                    subtitle: area.subtitle,
                    description: area.description,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-violet-500/12 px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-violet-500/24 transition-colors cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 text-cyan-400" />
                View Animation
              </button>
            </div>
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
