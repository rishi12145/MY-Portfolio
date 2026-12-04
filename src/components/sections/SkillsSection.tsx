"use client";

import { useState } from "react";
import { Cpu } from "lucide-react";
import { SKILL_GROUPS } from "@/data/skills";
import { SectionFrame, SectionHeader } from "@/components/layout/SectionFrame";

export function SkillsSection() {
  const [filterId, setFilterId] = useState<string>("all");
  const visibleGroups =
    filterId === "all" ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.id === filterId);

  return (
    <SectionFrame id="skills">
      <SectionHeader
        eyebrow="05 / Technical Stack"
        title="Skills & Domain Architecture"
        description="Verified programming languages, AI/ML frameworks, computer vision tools, remote sensing pipelines, and full-stack security technologies."
      />

      <div data-reveal className="flex flex-wrap gap-2 mb-8">
        <button
          type="button"
          onClick={() => setFilterId("all")}
          className={`rounded-full px-4 py-2 text-xs font-mono border transition-all cursor-pointer ${
            filterId === "all"
              ? "text-[var(--text-primary)] border-[var(--border-strong)] bg-blue-500/20"
              : "text-[var(--text-muted)] border-[var(--border-subtle)] bg-[var(--bg-glass)] hover:text-[var(--text-primary)]"
          }`}
        >
          All Categories ({SKILL_GROUPS.length})
        </button>
        {SKILL_GROUPS.map((group) => {
          const selected = group.id === filterId;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => setFilterId(group.id)}
              className={`rounded-full px-4 py-2 text-xs font-mono border transition-all cursor-pointer ${
                selected
                  ? "text-[var(--text-primary)] border-[var(--border-strong)] bg-blue-500/20"
                  : "text-[var(--text-muted)] border-[var(--border-subtle)] bg-[var(--bg-glass)] hover:text-[var(--text-primary)]"
              }`}
            >
              {group.category}
            </button>
          );
        })}
      </div>

      <div data-reveal className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleGroups.map((group) => (
          <div
            key={group.id}
            className="glass-panel rounded-3xl p-6 hover:border-[var(--border-strong)] transition-colors"
          >
            <div
              className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider"
              style={{ color: group.accentColor }}
            >
              <Cpu className="h-3.5 w-3.5" />
              {group.category}
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
              {group.tagline}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-mono text-[var(--text-primary)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
