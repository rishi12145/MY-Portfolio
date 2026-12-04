"use client";

import { Award, BookOpen, Code2, Star, Users } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/education";
import type { AchievementItem } from "@/data/types";
import { SectionFrame, SectionHeader } from "@/components/layout/SectionFrame";

function CategoryIcon({ category }: { category: AchievementItem["category"] }) {
  switch (category) {
    case "Publication":
      return <BookOpen className="h-4 w-4 text-violet-400" />;
    case "Award":
      return <Award className="h-4 w-4 text-amber-400" />;
    case "Competitive Programming":
      return <Code2 className="h-4 w-4 text-blue-400" />;
    case "Scholarship":
      return <Star className="h-4 w-4 text-emerald-400" />;
    case "Leadership":
    default:
      return <Users className="h-4 w-4 text-cyan-400" />;
  }
}

export function AchievementsSection() {
  const honorItems = ACHIEVEMENTS.filter((item) => item.category !== "Leadership");
  const leadershipItems = ACHIEVEMENTS.filter((item) => item.category === "Leadership");

  return (
    <SectionFrame id="achievements">
      <SectionHeader
        eyebrow="07 / Achievements & Leadership"
        title="Publications, Honors & Milestones"
        description="Verified academic milestones, competitive programming ratings, research awards, and campus leadership roles."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {honorItems.map((item) => (
          <div
            key={item.id}
            data-reveal
            className="glass-panel rounded-3xl p-6 flex flex-col justify-between hover:border-[var(--border-strong)] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)]">
                  <CategoryIcon category={item.category} />
                  {item.category}
                </span>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                  {item.period}
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="text-xs font-mono text-[var(--accent-blue)] mt-1">
                {item.issuer}
              </p>
              <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.description}
              </p>

              {item.id === "competitive-programming" && (
                <div className="mt-4 grid grid-cols-3 gap-2 pt-3 border-t border-[var(--border-subtle)]">
                  <div className="rounded-xl bg-[var(--bg-secondary)]/85 border border-[var(--border-subtle)] px-2.5 py-2">
                    <div className="text-[10px] font-mono text-[var(--text-muted)]">LeetCode</div>
                    <div className="text-xs font-semibold text-amber-300 mt-0.5">Knight 1600+</div>
                  </div>
                  <div className="rounded-xl bg-[var(--bg-secondary)]/85 border border-[var(--border-subtle)] px-2.5 py-2">
                    <div className="text-[10px] font-mono text-[var(--text-muted)]">CodeChef</div>
                    <div className="text-xs font-semibold text-blue-300 mt-0.5">1450+</div>
                  </div>
                  <div className="rounded-xl bg-[var(--bg-secondary)]/85 border border-[var(--border-subtle)] px-2.5 py-2">
                    <div className="text-[10px] font-mono text-[var(--text-muted)]">GFG</div>
                    <div className="text-xs font-semibold text-emerald-300 mt-0.5">1683 (29%)</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Dedicated Balanced 2-Column Campus Leadership Row */}
      {leadershipItems.length > 0 && (
        <div className="mt-8">
          <div data-reveal className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 mb-4">
            <Users className="h-3.5 w-3.5" />
            Campus Leadership &amp; Positions of Responsibility
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {leadershipItems.map((item) => (
              <div
                key={item.id}
                data-reveal
                className="glass-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:border-[var(--border-strong)] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300">
                      <CategoryIcon category={item.category} />
                      {item.category}
                    </span>
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-[var(--accent-blue)] mt-1">
                    {item.issuer}
                  </p>
                  <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="mt-4 pt-4 border-t border-[var(--border-subtle)] space-y-2">
                      {item.highlights.map((point, idx) => (
                        <li
                          key={idx}
                          className="text-xs sm:text-sm text-[var(--text-secondary)] flex items-start gap-2.5 leading-relaxed"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </SectionFrame>
  );
}
