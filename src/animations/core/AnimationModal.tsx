"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles, X } from "lucide-react";
import { ANIMATION_REGISTRY, type AnimationId } from "./AnimationRegistry";
import { AnimationPlayer } from "./AnimationPlayer";
import { AnimationTimeline } from "./AnimationTimeline";

export interface AnimationModalTarget {
  animationId: AnimationId;
  title: string;
  subtitle?: string;
  description?: string;
}

export function AnimationModal({
  target,
  onClose,
}: {
  target: AnimationModalTarget | null;
  onClose: () => void;
}) {
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [progress, setProgress] = useState(0);
  const [showLabels, setShowLabels] = useState(true);

  const def = target ? ANIMATION_REGISTRY[target.animationId] : null;
  const activeStage = def
    ? Math.min(def.stages.length - 1, Math.floor(progress * def.stages.length))
    : 0;

  useEffect(() => {
    if (!target) {
      setPlaying(false);
      return;
    }
    setProgress(0);
    setSpeed(1);
    setShowLabels(true);
    setPlaying(true);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.code === "Space") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
      if (e.key === "r" || e.key === "R") {
        setProgress(0);
        setPlaying(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [target, onClose]);

  const handleAdvance = useCallback((dtNorm: number) => {
    setProgress((prev) => {
      const next = prev + dtNorm;
      if (next >= 1) {
        setPlaying(false);
        return 1;
      }
      return next;
    });
  }, []);

  const handleTogglePlay = () => {
    if (progress >= 1) {
      setProgress(0);
      setPlaying(true);
      return;
    }
    setPlaying((p) => !p);
  };

  const handleReplay = () => {
    setProgress(0);
    setPlaying(true);
  };

  const handleSelectStage = (idx: number) => {
    if (!def) return;
    setProgress((idx + 0.04) / def.stages.length);
  };

  return (
    <AnimatePresence>
      {target && def && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-lg"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`3D Animation: ${target.title}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-3xl border border-white/15 bg-[#040712]/95 p-5 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-cyan-400">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    Stage {activeStage + 1} of {def.stages.length}: {def.stages[activeStage]}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-1.5 leading-snug">
                  {target.title}
                </h3>
                {target.subtitle && (
                  <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                    {target.subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close 3D animation modal"
                className="rounded-full p-2 border border-white/15 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Genuine 3D Interactive Scene Stage */}
            <div className="mt-5 relative h-[320px] sm:h-[420px] lg:h-[450px] w-full rounded-2xl border border-white/12 overflow-hidden bg-[radial-gradient(circle_at_50%_40%,rgba(37,99,235,0.12),rgba(2,3,8,0.98))]">
              <AnimationPlayer
                label={target.title}
                playing={playing}
                speed={speed}
                durationSec={def.durationSec}
                progress={progress}
                activeStage={activeStage}
                showLabels={showLabels}
                onAdvance={handleAdvance}
                renderScene={(props) => {
                  const SceneComp = def.Component;
                  return <SceneComp {...props} />;
                }}
              />
              <div className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/70 border border-white/10 px-3 py-1 text-[10px] font-mono text-slate-300">
                Drag to orbit • Scroll to zoom • Space to pause
              </div>
            </div>

            {/* Technical Explanation */}
            <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {target.description ?? def.summary}
            </p>

            {/* Synced Stage Timeline + Controls */}
            <div className="mt-4">
              <AnimationTimeline
                playing={playing}
                speed={speed}
                progress={progress}
                stages={def.stages}
                activeStage={activeStage}
                showLabels={showLabels}
                onTogglePlay={handleTogglePlay}
                onReplay={handleReplay}
                onSpeedChange={setSpeed}
                onSelectStage={handleSelectStage}
                onToggleLabels={() => setShowLabels((s) => !s)}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
