"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, BookOpen, Briefcase, ChevronDown, ChevronUp, Cpu, Database, Layers, MapPin, Play, Target } from "lucide-react";
import { EXPERIENCES } from "@/data/experience";
import { SectionFrame, SectionHeader } from "@/components/layout/SectionFrame";
import type { AnimationModalTarget } from "@/animations/core/AnimationModal";

export function ExperienceSection({
  onViewAnimation,
}: {
  onViewAnimation: (target: AnimationModalTarget) => void;
}) {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0]?.id ?? "");

  return (
    <SectionFrame id="experience">
      <SectionHeader
        eyebrow="02 / Experience"
        title="Engineering & Applied Internships"
        description="Hands-on experience across IIT Patna, VaultofCodes, CDAC Noida, and IIIT Vadodara—each backed by an interactive 3D workflow visualization."
      />

      <div className="relative space-y-6 before:hidden md:before:block before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-[1px] before:bg-[var(--border-subtle)]">
        {EXPERIENCES.map((exp) => {
          const isExpanded = expandedId === exp.id;
          return (
            <div key={exp.id} data-reveal className="relative md:pl-14">
              <div
                aria-hidden="true"
                className={`hidden md:flex absolute left-2 top-6 h-5 w-5 rounded-full items-center justify-center border transition-colors ${
                  isExpanded
                    ? "bg-blue-500/25 border-blue-400"
                    : "bg-[var(--bg-secondary)] border-[var(--border-subtle)]"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isExpanded ? "bg-blue-400" : "bg-slate-500"
                  }`}
                />
              </div>

              <div
                className={`glass-panel rounded-3xl p-6 sm:p-8 transition-all ${
                  isExpanded
                    ? "border-[var(--border-strong)] shadow-xl shadow-blue-950/20"
                    : "hover:border-[var(--border-strong)]/60"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent-blue)]">
                        <Briefcase className="h-3.5 w-3.5" />
                        {exp.domain}
                      </span>
                      {exp.award && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-400/35 px-2.5 py-0.5 text-[11px] font-mono text-amber-300">
                          <Award className="h-3 w-3" />
                          {exp.award}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)] mt-1.5">
                      {exp.role} — <span className="text-[var(--accent-blue)]">{exp.organization}</span>
                    </h3>
                  </div>

                  <div className="text-left sm:text-right shrink-0">
                    <div className="text-xs font-mono text-[var(--text-primary)]">{exp.period}</div>
                    <div className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] mt-1">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-6">
                    {exp.researchDetails && (
                      <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-violet-400/35 bg-violet-500/12 px-3 py-1 text-[11px] font-mono text-violet-300">
                        Research Focus: {exp.researchDetails.researchFocus}
                      </div>
                    )}

                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {exp.summary}
                    </p>

                    {exp.metrics && (
                      <div className="grid grid-cols-3 gap-2.5 mt-4">
                        {exp.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 px-3 py-2.5"
                          >
                            <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                              {m.label}
                            </div>
                            <div className="font-display text-xs sm:text-sm font-semibold text-[var(--text-primary)] mt-0.5 truncate">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {exp.researchDetails && !isExpanded && (
                      <p className="mt-3 text-sm font-medium text-[var(--accent-blue)]">
                        {exp.researchDetails.overviewSecondary}
                      </p>
                    )}

                    {!(isExpanded && exp.researchDetails) && (
                      <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-3.5">
                        {(isExpanded ? exp.bullets : exp.bullets.slice(0, 3)).map((bullet, idx) => (
                          <li
                            key={idx}
                            className="text-xs sm:text-sm text-[var(--text-secondary)] flex items-start gap-2.5 leading-relaxed"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-blue)] shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div
                    onClick={() =>
                      onViewAnimation({
                        animationId: exp.animationId,
                        title: `${exp.role} — ${exp.organization}`,
                        subtitle: `${exp.domain} • ${exp.period}`,
                        description: exp.summary,
                      })
                    }
                    className="lg:col-span-6 lg:self-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#03050d] cursor-pointer hover:border-[var(--border-strong)] transition-colors"
                  >
                    <Image
                      src={exp.image}
                      alt={`${exp.organization} — ${exp.role}`}
                      width={1024}
                      height={576}
                      className="w-full h-auto object-contain block"
                    />
                  </div>
                </div>

                {isExpanded && exp.researchDetails && (
                  <div className="mt-6 pt-6 border-t border-[var(--border-subtle)] space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* 1. Research Overview */}
                      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-400 mb-2">
                          <Layers className="h-3.5 w-3.5" />
                          1. Research Overview
                        </div>
                        <p className="text-xs font-mono text-violet-300 mb-2">
                          Focus: {exp.researchDetails.researchFocus}
                        </p>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {exp.researchDetails.overviewSecondary} Conducted deep-learning splicing forensics research under the Computer Vision and Digital Image Forensics track at {exp.organization}.
                        </p>
                      </div>

                      {/* 2. Research Objectives */}
                      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
                          <Target className="h-3.5 w-3.5" />
                          2. Research Objectives
                        </div>
                        <ul className="space-y-2">
                          {exp.researchDetails.objectives.map((obj, idx) => (
                            <li key={idx} className="text-xs sm:text-sm text-[var(--text-secondary)] flex items-start gap-2 leading-relaxed">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* 3. Technical Methodology & 5. Dataset & Preprocessing */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-400 mb-2.5">
                          <Cpu className="h-3.5 w-3.5" />
                          3. Technical Methodology
                        </div>
                        <ul className="space-y-2">
                          {exp.researchDetails.methodology.map((item, idx) => (
                            <li key={idx} className="text-xs sm:text-sm text-[var(--text-secondary)] flex items-start gap-2 leading-relaxed">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-violet-400 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-400 mb-2.5">
                          <Database className="h-3.5 w-3.5" />
                          5. Dataset &amp; Preprocessing
                        </div>
                        <ul className="space-y-2">
                          {exp.researchDetails.datasetAndPreprocessing.map((item, idx) => (
                            <li key={idx} className="text-xs sm:text-sm text-[var(--text-secondary)] flex items-start gap-2 leading-relaxed">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* 4. CNN Architecture Benchmarking */}
                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 sm:p-5">
                      <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent-blue)] mb-3">
                        4. CNN Architecture Benchmarking
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {exp.researchDetails.architectures.map((arch) => (
                          <div
                            key={arch.name}
                            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-3.5"
                          >
                            <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                              {arch.name}
                            </div>
                            <div className="text-[11px] font-mono text-cyan-300 mt-0.5">
                              {arch.role}
                            </div>
                            <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                              {arch.note}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 6. Experimental Evaluation & 7. Technologies Used */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 sm:p-5">
                        <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2.5">
                          6. Experimental Evaluation
                        </div>
                        <ul className="space-y-2">
                          {exp.researchDetails.evaluation.map((line, idx) => (
                            <li key={idx} className="text-xs sm:text-sm text-[var(--text-secondary)] flex items-start gap-2 leading-relaxed">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 sm:p-5">
                        <div className="text-xs font-mono uppercase tracking-wider text-violet-400 mb-2.5">
                          7. Technologies Used
                        </div>
                        <div className="space-y-2.5">
                          {exp.researchDetails.techCategories.map((cat) => (
                            <div key={cat.group}>
                              <div className="text-[11px] font-mono text-[var(--text-muted)] mb-1">
                                {cat.group}
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {cat.items.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-2.5 py-0.5 text-[11px] font-mono text-[var(--text-primary)]"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* 8. Research Publication */}
                    <div className="rounded-2xl border border-violet-400/35 bg-gradient-to-br from-violet-500/10 via-blue-500/8 to-cyan-500/8 p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-300">
                          <BookOpen className="h-3.5 w-3.5" />
                          8. {exp.researchDetails.publication.heading}
                        </div>
                        <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-mono text-violet-200">
                          {exp.researchDetails.publication.venue}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {exp.researchDetails.publication.context}
                      </p>
                      <p className="mt-2 text-xs font-mono text-cyan-300">
                        {exp.researchDetails.publication.verifiedResult}
                      </p>
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {exp.researchDetails.publication.metadataFields.map((field) => (
                          <div
                            key={field.label}
                            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 px-3 py-2"
                          >
                            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
                              {field.label}
                            </div>
                            <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                              {field.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--border-subtle)]">
                  <div className="flex flex-wrap gap-2">
                    {!(isExpanded && exp.researchDetails) &&
                      exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-mono text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? "" : exp.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                    >
                      {isExpanded ? (
                        <>
                          Hide Details <ChevronUp className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          View Details <ChevronDown className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onViewAnimation({
                          animationId: exp.animationId,
                          title: `${exp.role} — ${exp.organization}`,
                          subtitle: `${exp.domain} • ${exp.period}`,
                          description: exp.summary,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5" />
                      View Animation
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionFrame>
  );
}
