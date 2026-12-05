"use client";

import { useEffect, useState } from "react";

export type ViewportBand = "desktop" | "tablet" | "mobile";

export interface ReadingTargetState {
  activeSectionId: string;
  /** Normalized screen coordinates [0..1] across width & height (0 = left/top, 1 = right/bottom) */
  targetNormX: number;
  targetNormY: number;
  /** Scroll progress [0..1] across full page */
  scrollProgress: number;
  viewportBand: ViewportBand;
  pageVisible: boolean;
}

const SECTION_IDS = [
  "hero",
  "about",
  "experience",
  "research",
  "projects",
  "skills",
  "education",
  "achievements",
  "certifications",
  "contact",
] as const;

function getViewportBand(width: number): ViewportBand {
  if (width >= 1024) return "desktop";
  if (width >= 640) return "tablet";
  return "mobile";
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

export function useReadingTarget(): ReadingTargetState {
  const [state, setState] = useState<ReadingTargetState>({
    activeSectionId: "hero",
    targetNormX: 0.42,
    targetNormY: 0.46,
    scrollProgress: 0,
    viewportBand: "desktop",
    pageVisible: true,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const visibilityScores = new Map<string, number>();
    let rafId = 0;

    const sectionElements = SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    const computeTarget = () => {
      rafId = 0;
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 720;
      const scrollTop = window.scrollY || window.pageYOffset || 0;
      const docHeight = Math.max(
        1,
        document.documentElement.scrollHeight - vh
      );
      const scrollProgress = clamp(scrollTop / docHeight, 0, 1);

      // Determine best section by intersection ratio weighted toward the upper-middle reading band (~40% viewport height)
      const readingFocalY = vh * 0.42;
      let bestSectionId = "hero";
      let bestScore = -Infinity;
      let bestSectionEl: HTMLElement | null = null;

      for (const el of sectionElements) {
        const rect = el.getBoundingClientRect();
        const visibleTop = Math.max(rect.top, 0);
        const visibleBottom = Math.min(rect.bottom, vh);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);

        if (visibleHeight <= 0) continue;

        const centerY = (visibleTop + visibleBottom) * 0.5;
        const distFromFocal = Math.abs(centerY - readingFocalY) / vh;
        const ioRatio = visibilityScores.get(el.id) ?? 0;
        const score = visibleHeight / vh + ioRatio * 0.65 - distFromFocal * 0.45;

        if (score > bestScore) {
          bestScore = score;
          bestSectionId = el.id;
          bestSectionEl = el;
        }
      }

      // Within the active section, locate the primary content block / card / heading closest to the reading focal line
      let targetNormX = vw < 640 ? 0.5 : 0.44;
      let targetNormY = 0.44;

      if (bestSectionEl) {
        const focusCandidates = bestSectionEl.querySelectorAll<HTMLElement>(
          "article, .glass-panel, h1, h2, h3"
        );
        let bestBlockRect: DOMRect | null = null;
        let bestBlockScore = -Infinity;

        focusCandidates.forEach((node) => {
          const r = node.getBoundingClientRect();
          if (r.width < 80 || r.height < 24) return;
          const vTop = Math.max(r.top, 64);
          const vBot = Math.min(r.bottom, vh - 32);
          const vH = vBot - vTop;
          if (vH <= 0) return;

          const midY = (vTop + vBot) * 0.5;
          const dist = Math.abs(midY - readingFocalY) / vh;
          // Prefer full cards/articles slightly over small headings when both overlap
          const areaBonus = node.tagName === "ARTICLE" ? 0.18 : 0.05;
          const s = vH / vh + areaBonus - dist * 0.7;
          if (s > bestBlockScore) {
            bestBlockScore = s;
            bestBlockRect = r;
          }
        });

        const refRect = bestBlockRect ?? bestSectionEl.getBoundingClientRect();
        const clampedTop = clamp(refRect.top, 48, vh - 48);
        const clampedBot = clamp(refRect.bottom, 48, vh - 48);
        const centerY = (clampedTop + clampedBot) * 0.5;
        const centerX = refRect.left + refRect.width * 0.5;

        // Bias slightly left of center on desktop so the satellite on the right shines inward across the reading zone
        const rawNormX = clamp(centerX / vw, 0.24, 0.64);
        targetNormX = vw < 640 ? clamp(centerX / vw, 0.32, 0.68) : rawNormX;
        targetNormY = clamp(centerY / vh, 0.22, 0.78);
      }

      const viewportBand = getViewportBand(vw);
      const pageVisible = document.visibilityState !== "hidden";

      setState((prev) => {
        if (
          prev.activeSectionId === bestSectionId &&
          prev.viewportBand === viewportBand &&
          prev.pageVisible === pageVisible &&
          Math.abs(prev.targetNormX - targetNormX) < 0.008 &&
          Math.abs(prev.targetNormY - targetNormY) < 0.008 &&
          Math.abs(prev.scrollProgress - scrollProgress) < 0.004
        ) {
          return prev;
        }
        return {
          activeSectionId: bestSectionId,
          targetNormX,
          targetNormY,
          scrollProgress,
          viewportBand,
          pageVisible,
        };
      });
    };

    const scheduleUpdate = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(computeTarget);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          if (target.id) {
            visibilityScores.set(target.id, entry.intersectionRatio);
          }
        }
        scheduleUpdate();
      },
      {
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
        rootMargin: "-10% 0px -15% 0px",
      }
    );

    sectionElements.forEach((el) => observer.observe(el));

    const onVisibilityChange = () => {
      scheduleUpdate();
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    computeTarget();

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return state;
}
