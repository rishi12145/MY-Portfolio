"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, FolderGit2, Github, Layers, Play, X } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { GITHUB_REPOSITORIES } from "@/data/repositories";
import type { ProjectCategory, ProjectItem } from "@/data/types";
import { SectionFrame, SectionHeader } from "@/components/layout/SectionFrame";
import type { AnimationModalTarget } from "@/animations/core/AnimationModal";
import { InspectIQCaseStudy } from "@/components/projects/InspectIQCaseStudy";
import { MarketMindCaseStudy } from "@/components/projects/MarketMindCaseStudy";

const FILTERS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: `All Projects (${PROJECTS.length})` },
  { id: "remote-sensing", label: "Remote Sensing" },
  { id: "ai-cv", label: "Agentic AI, CV & RL" },
  { id: "full-stack", label: "Full-Stack" },
  { id: "systems", label: "Hardware & Systems" },
];

function ProjectDetailModal({
  project,
  onClose,
  onViewAnimation,
}: {
  project: ProjectItem | null;
  onClose: () => void;
  onViewAnimation: (target: AnimationModalTarget) => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/78 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="relative w-full bg-[#03050d] border-b border-[var(--border-subtle)] flex items-center justify-center p-3 sm:p-4">
              <Image
                src={project.image}
                alt={project.title}
                width={1024}
                height={576}
                className="w-full h-auto max-h-[380px] object-contain rounded-xl block"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 rounded-full p-2 bg-black/70 border border-white/15 text-white hover:bg-black/90 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="text-xs font-mono uppercase tracking-widest"
                  style={{ color: project.accentColor }}
                >
                  {project.categoryLabel}
                </span>
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  {project.period}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] mt-2">
                {project.title}
              </h3>
              <p className="text-sm font-medium text-[var(--text-muted)] mt-1">
                {project.subtitle}
              </p>

              <div
                className={`grid gap-3 mt-6 ${
                  project.metrics.length >= 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"
                }`}
              >
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5"
                  >
                    <div className="text-[11px] font-mono uppercase text-[var(--text-muted)]">
                      {m.label}
                    </div>
                    <div className="font-display text-base sm:text-lg font-semibold text-[var(--text-primary)] mt-0.5">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.description}
              </p>

              {project.caseStudyKey === "inspectiq" ? (
                <InspectIQCaseStudy />
              ) : project.caseStudyKey === "marketmind" ? (
                <MarketMindCaseStudy />
              ) : (
                <>
                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-blue)] mb-3">
                      Architecture &amp; Engineering Highlights
                    </h4>
                    <ul className="space-y-2.5">
                      {project.architecture.map((line, i) => (
                        <li
                          key={i}
                          className="text-sm text-[var(--text-secondary)] flex items-start gap-2.5 leading-relaxed"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: project.accentColor }}
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-mono text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-3 pt-5 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onViewAnimation({
                      animationId: project.animationId,
                      title: project.title,
                      subtitle: project.subtitle,
                      description: project.description,
                    });
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
                >
                  <Play className="h-4 w-4" />
                  View 3D Animation
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all"
                >
                  <Github className="h-4 w-4" />
                  GitHub Repository
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                {project.secondaryGithubUrl && (
                  <a
                    href={project.secondaryGithubUrl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <Github className="h-4 w-4 text-[var(--accent-blue)]" />
                    {project.secondaryGithubUrl.label}
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--accent-blue)] hover:bg-blue-500/10 transition-colors"
                  >
                    Live Demo
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProjectsSection({
  onViewAnimation,
}: {
  onViewAnimation: (target: AnimationModalTarget) => void;
}) {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(() => {
    if (filter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const featuredList = visibleProjects.filter((p) => p.featured);
  const secondaryList = visibleProjects.filter((p) => !p.featured);

  return (
    <SectionFrame id="projects">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <SectionHeader
          eyebrow="04 / Selected Work"
          title="Engineering & AI Systems"
          description="Full-stack web applications, systems projects, and applied computer vision pipelines—each paired with an interactive 3D workflow simulation."
        />

        <div data-reveal className="flex flex-wrap gap-2 lg:mb-16">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-3.5 py-2 text-xs font-mono transition-all cursor-pointer border ${
                filter === f.id
                  ? "bg-blue-500/20 border-blue-400/50 text-[var(--text-primary)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Alternating large horizontal editorial layouts for featured projects */}
      <div className="space-y-10">
        {featuredList.map((project, index) => {
          const reversed = index % 2 === 1;
          return (
            <article
              key={project.id}
              data-reveal
              className="glass-panel rounded-3xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center group hover:border-[var(--border-strong)] transition-all"
            >
              <div
                onClick={() => setSelectedProject(project)}
                className={`lg:col-span-6 relative w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#03050d] cursor-pointer ${
                  reversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  width={1024}
                  height={576}
                  className="w-full h-auto object-contain block transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              <div className={`lg:col-span-6 ${reversed ? "lg:order-1" : "lg:order-2"}`}>
                <div
                  className="text-xs font-mono uppercase tracking-[0.18em]"
                  style={{ color: project.accentColor }}
                >
                  {project.categoryLabel}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] mt-2">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-[var(--text-muted)] mt-1">
                  {project.subtitle}
                </p>

                <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {project.description}
                </p>

                <div
                  className={`grid gap-2.5 mt-5 ${
                    project.metrics.length >= 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"
                  }`}
                >
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2.5"
                    >
                      <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
                        {m.label}
                      </div>
                      <div className="font-display text-sm sm:text-base font-semibold text-[var(--text-primary)] mt-0.5 truncate">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 7).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] font-mono text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onViewAnimation({
                        animationId: project.animationId,
                        title: project.title,
                        subtitle: project.subtitle,
                        description: project.description,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-600 to-violet-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" />
                    View Animation
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 border border-blue-400/35 px-4 py-2.5 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-blue-500/25 transition-all cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5 text-blue-400" />
                    View Project
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-4 py-2.5 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-2.5 text-xs sm:text-sm font-medium text-cyan-300 hover:bg-cyan-500/20 transition-colors"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Remaining Projects */}
      {secondaryList.length > 0 && (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryList.map((project) => (
            <article
              key={project.id}
              data-reveal
              className="glass-panel rounded-3xl p-5 sm:p-6 flex flex-col justify-between group hover:border-[var(--border-strong)] transition-all"
            >
              <div>
                <div
                  onClick={() => setSelectedProject(project)}
                  className="relative w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#03050d] mb-5 cursor-pointer"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={1024}
                    height={576}
                    className="w-full h-auto object-contain block transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span style={{ color: project.accentColor }}>{project.categoryLabel}</span>
                  <span className="text-[var(--text-muted)]">{project.period}</span>
                </div>

                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] mt-1.5">
                  {project.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{project.subtitle}</p>
                <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-mono text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onViewAnimation({
                          animationId: project.animationId,
                          title: project.title,
                          subtitle: project.subtitle,
                          description: project.description,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-600 to-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
                    >
                      <Play className="h-3 w-3" />
                      View Animation
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-blue)] hover:underline cursor-pointer"
                    >
                      View Project
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-cyan-400 hover:underline"
                      >
                        Live
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Additional Standalone GitHub Repositories */}
      <div id="repositories" className="mt-20 pt-12 border-t border-[var(--border-subtle)]">
        <div data-reveal className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 mb-2">
              <FolderGit2 className="h-3.5 w-3.5" />
              Additional Open-Source Repositories • github.com/rishi12145
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              Additional Open-Source Codebases
            </h3>
          </div>
          <a
            href="https://github.com/rishi12145"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-4 py-2 text-xs font-mono text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            <Github className="h-3.5 w-3.5" />
            View All on GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {GITHUB_REPOSITORIES.map((repo) => (
            <div
              key={repo.id}
              data-reveal
              className="glass-panel rounded-2xl p-5 flex flex-col justify-between hover:border-[var(--border-strong)] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[var(--text-muted)]">
                  <span className="text-cyan-400 truncate">{repo.domain}</span>
                  <span className="shrink-0">{repo.language}</span>
                </div>
                <h4 className="font-mono text-sm font-semibold text-[var(--text-primary)] mt-2 break-all">
                  {repo.name}
                </h4>
                <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                  {repo.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onViewAnimation({
                      animationId: repo.animationId,
                      title: repo.name,
                      subtitle: `${repo.domain} (${repo.language})`,
                      description: repo.description,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/20 border border-violet-400/40 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-violet-500/35 transition-colors cursor-pointer"
                >
                  <Play className="h-3 w-3 text-cyan-300" />
                  View Animation
                </button>

                <div className="flex items-center gap-2.5">
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono text-cyan-400 hover:underline inline-flex items-center gap-0.5"
                    >
                      Live <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1"
                  >
                    <Github className="h-3 w-3" />
                    Repo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onViewAnimation={onViewAnimation}
      />
    </SectionFrame>
  );
}
