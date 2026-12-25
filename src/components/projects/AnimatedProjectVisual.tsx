"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { ProjectItem } from "@/data/types";
import { useDevice } from "@/providers/DeviceProvider";

function AnimatedDiagram({ project }: { project: ProjectItem }) {
  const { reducedMotion } = useDevice();

  if (project.visualTheme === "insar") {
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#030712]">
        <motion.div
          animate={reducedMotion ? undefined : { scale: [1, 1.04, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-full h-full"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
        </motion.div>
        {/* Animated InSAR radar scan sweep */}
        {!reducedMotion && (
          <motion.div
            animate={{ x: ["-120%", "220%"] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent skew-x-[-18deg]"
          />
        )}
        <div className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 backdrop-blur-md border border-cyan-400/40 px-2.5 py-1 text-[10px] font-mono text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
          InSAR Live Telemetry
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#03050d] flex flex-col justify-between p-4 sm:p-5 select-none">
      {/* Subtle animated background grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-16 h-48 w-48 rounded-full blur-3xl opacity-25"
        style={{ backgroundColor: project.accentColor }}
      />

      {/* Top telemetry header */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="text-[10px] font-mono uppercase tracking-[0.18em]" style={{ color: project.accentColor }}>
          {project.categoryLabel}
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 border border-white/10 px-2 py-0.5 text-[10px] font-mono text-slate-300">
          <span
            className="h-1.5 w-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: project.accentColor }}
          />
          {project.period}
        </span>
      </div>

      {/* Domain-specific animated visual center */}
      <div className="relative z-10 flex-1 flex items-center justify-center my-2">
        {project.visualTheme === "inspectiq" && (
          <div className="w-full grid grid-cols-12 gap-2.5 items-center">
            <div className="col-span-6 rounded-xl border border-cyan-400/35 bg-cyan-500/8 p-3 space-y-2">
              <div className="text-[10px] font-mono text-cyan-300">C1–C5 MULTI-VIEW</div>
              <div className="text-xs font-display font-semibold text-white">
                YOLO11s + WideResNet50-2
              </div>
              <div className="text-[10px] font-mono text-slate-300">
                13-Tool LangGraph Agent
              </div>
            </div>
            <div className="col-span-6 space-y-1.5">
              <div className="rounded-lg bg-black/50 border border-white/10 px-2.5 py-1.5 flex justify-between text-[10px] font-mono">
                <span className="text-slate-300">AUROC</span>
                <span className="text-cyan-300 font-semibold">96.17%</span>
              </div>
              <div className="rounded-lg bg-black/50 border border-white/10 px-2.5 py-1.5 flex justify-between text-[10px] font-mono">
                <span className="text-slate-300">Recall</span>
                <span className="text-violet-300 font-semibold">97.22%</span>
              </div>
              <div className="rounded-lg bg-black/50 border border-white/10 px-2.5 py-1.5 flex justify-between text-[10px] font-mono">
                <span className="text-slate-300">CPU</span>
                <span className="text-amber-300 font-semibold">~677 ms</span>
              </div>
            </div>
          </div>
        )}

        {project.visualTheme === "marketmind" && (
          <div className="w-full grid grid-cols-12 gap-2.5 items-center">
            <div className="col-span-6 rounded-xl border border-emerald-400/35 bg-emerald-500/8 p-3 space-y-2">
              <div className="text-[10px] font-mono text-emerald-300">12-ROLE STATEGRAPH</div>
              <div className="text-xs font-display font-semibold text-white">
                Qdrant RRF + NetworkX KG
              </div>
              <div className="text-[10px] font-mono text-slate-300">
                SSE 16-View Platform
              </div>
            </div>
            <div className="col-span-6 space-y-1.5">
              <div className="rounded-lg bg-black/50 border border-white/10 px-2.5 py-1.5 flex justify-between text-[10px] font-mono">
                <span className="text-slate-300">Sentiment F1</span>
                <span className="text-emerald-300 font-semibold">0.9492</span>
              </div>
              <div className="rounded-lg bg-black/50 border border-white/10 px-2.5 py-1.5 flex justify-between text-[10px] font-mono">
                <span className="text-slate-300">Benchmarks</span>
                <span className="text-cyan-300 font-semibold">6 Archs</span>
              </div>
              <div className="rounded-lg bg-black/50 border border-white/10 px-2.5 py-1.5 flex justify-between text-[10px] font-mono">
                <span className="text-slate-300">Peak RAM</span>
                <span className="text-amber-300 font-semibold">935.6 MiB</span>
              </div>
            </div>
          </div>
        )}

        {project.visualTheme === "medical" && (
          <div className="w-full grid grid-cols-12 gap-3 items-center">
            <div className="col-span-5 flex items-center justify-center">
              <div className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-full border border-violet-400/50 bg-violet-950/25 flex items-center justify-center overflow-hidden">
                <div className="h-20 w-20 rounded-full border border-dashed border-violet-300/40" />
                <motion.div
                  animate={reducedMotion ? undefined : { scale: [1, 1.25, 1], opacity: [0.55, 0.95, 0.55] }}
                  transition={{ duration: 2.4, repeat: Infinity }}
                  className="absolute right-6 top-8 h-7 w-9 rounded-full bg-pink-500/40 border border-pink-400"
                />
                {!reducedMotion && (
                  <motion.div
                    animate={{ y: [-60, 60, -60] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-violet-400 to-transparent"
                  />
                )}
              </div>
            </div>
            <div className="col-span-7 space-y-2">
              {[
                { label: "ROC-AUC", val: "0.9888", pct: "98%" },
                { label: "Test Acc", val: "94.6%", pct: "94%" },
                { label: "F1-Score", val: "93.16%", pct: "93%" },
              ].map((row, idx) => (
                <div key={row.label} className="rounded-lg bg-black/50 border border-white/10 px-2.5 py-1.5">
                  <div className="flex justify-between text-[10px] font-mono text-slate-300">
                    <span>{row.label}</span>
                    <span className="text-violet-300 font-semibold">{row.val}</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: row.pct }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: idx * 0.12 }}
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-pink-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.visualTheme === "forensics" && (
          <div className="w-full space-y-3">
            <div className="flex items-center justify-between gap-4 px-2">
              <motion.div
                animate={reducedMotion ? undefined : { y: [-3, 3, -3] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="h-20 w-24 rounded-2xl border border-sky-400/50 bg-sky-500/10 p-2 flex flex-col justify-between"
              >
                <span className="text-[9px] font-mono text-sky-300">GENUINE</span>
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                </div>
              </motion.div>

              <div className="flex-1 flex flex-col items-center">
                <span className="text-[9px] font-mono text-slate-300 mb-1">Triplet Margin</span>
                <div className="w-full h-[2px] bg-gradient-to-r from-sky-400 via-white/60 to-rose-400 relative">
                  {!reducedMotion && (
                    <motion.span
                      animate={{ left: ["10%", "85%", "10%"] }}
                      transition={{ duration: 3.4, repeat: Infinity }}
                      className="absolute -top-1 h-2.5 w-2.5 rounded-full bg-white shadow"
                    />
                  )}
                </div>
                <span className="text-[9px] font-mono text-sky-300 mt-1">0.908 ROC-AUC</span>
              </div>

              <motion.div
                animate={reducedMotion ? undefined : { y: [3, -3, 3] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="h-20 w-24 rounded-2xl border border-rose-400/50 bg-rose-500/10 p-2 flex flex-col justify-between"
              >
                <span className="text-[9px] font-mono text-rose-300">FORGED</span>
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                </div>
              </motion.div>
            </div>
            <svg viewBox="0 0 320 40" className="w-full h-9 opacity-85">
              <motion.path
                d="M15 28 C55 6, 85 36, 125 18 C160 4, 200 34, 245 15 C270 6, 295 24, 308 18"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
              />
            </svg>
          </div>
        )}

        {project.visualTheme === "splicing" && (
          <div className="w-full grid grid-cols-3 gap-2.5 items-end px-1">
            {[
              { name: "ResNet50", h: "h-16", val: "Benchmark", tone: "bg-slate-600/60 border-slate-400/30" },
              { name: "InceptionV3", h: "h-20", val: "CASIA 2.0", tone: "bg-blue-600/35 border-blue-400/40" },
              { name: "DenseNet201", h: "h-28", val: "99.42%", tone: "bg-violet-600/45 border-violet-400/70" },
            ].map((bar, idx) => (
              <motion.div
                key={bar.name}
                initial={{ scaleY: 0.4, opacity: 0.5 }}
                whileInView={{ scaleY: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                style={{ originY: 1 }}
                className={`${bar.h} rounded-xl border ${bar.tone} p-2.5 flex flex-col justify-between`}
              >
                <span className="text-[10px] font-mono text-white font-semibold">{bar.val}</span>
                <span className="text-[10px] font-mono text-slate-300">{bar.name}</span>
              </motion.div>
            ))}
          </div>
        )}

        {project.visualTheme === "campus" && (
          <div className="w-full grid grid-cols-3 gap-2 items-center">
            {[
              { title: "React 18 SPA", sub: "9 Student + 12 Admin" },
              { title: "Supabase PG", sub: "12-Table RLS & JWT" },
              { title: "Cloudflare Edge", sub: "65 Tests + CI/CD" },
            ].map((node, idx) => (
              <motion.div
                key={node.title}
                animate={reducedMotion ? undefined : { borderColor: ["rgba(96,165,250,0.25)", "rgba(56,189,248,0.75)", "rgba(96,165,250,0.25)"] }}
                transition={{ duration: 2.8, delay: idx * 0.5, repeat: Infinity }}
                className="rounded-xl border bg-black/55 p-3 text-center"
              >
                <div className="text-[11px] font-mono text-sky-300 font-semibold">{node.title}</div>
                <div className="text-[10px] text-slate-400 mt-1">{node.sub}</div>
              </motion.div>
            ))}
          </div>
        )}

        {project.visualTheme === "ai5g" && (
          <div className="w-full grid grid-cols-12 gap-3 items-center">
            <div className="col-span-6 rounded-xl border border-cyan-400/40 bg-black/60 p-3">
              <div className="text-[10px] font-mono text-cyan-300">AUTO-SM1 DQN POLICY</div>
              <div className="text-2xl font-display font-bold text-white mt-1">-25.05%</div>
              <div className="text-[10px] font-mono text-emerald-400 mt-0.5">0.00% User Drop</div>
            </div>
            <div className="col-span-6 flex flex-col gap-2">
              {["BS Agent 01 • Active", "BS Agent 02 • Sleep SM1", "Replay Buffer • 10K"].map((item, i) => (
                <motion.div
                  key={item}
                  animate={reducedMotion ? undefined : { x: [0, 4, 0] }}
                  transition={{ duration: 2.2, delay: i * 0.35, repeat: Infinity }}
                  className="rounded-lg border border-violet-400/30 bg-violet-500/10 px-2.5 py-1.5 text-[10px] font-mono text-slate-200"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {project.visualTheme === "trading" && (
          <div className="w-full space-y-2">
            <svg viewBox="0 0 320 90" className="w-full h-24">
              <motion.polyline
                points="10,75 45,62 80,68 120,42 165,48 205,22 250,30 305,12"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.8"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4 }}
              />
            </svg>
            <div className="flex justify-between text-[10px] font-mono text-slate-300 px-1">
              <span>250+ Participants</span>
              <span className="text-emerald-400">1,200+ Live Trades</span>
              <span>99.9% Uptime</span>
            </div>
          </div>
        )}

        {project.visualTheme === "booking" && (
          <div className="w-full grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-indigo-400/40 bg-black/55 p-3">
              <div className="text-[10px] font-mono text-indigo-300">VALIDATED VOLUME</div>
              <div className="text-xl font-display font-bold text-white mt-1">2,500+</div>
              <div className="text-[10px] text-slate-400">Bookings &amp; 1,800+ E-Tickets</div>
            </div>
            <div className="rounded-xl border border-blue-400/30 bg-black/55 p-3 flex flex-col justify-center gap-1.5 text-[10px] font-mono text-slate-300">
              <span>• Razorpay Sandbox</span>
              <span>• Google Maps + Weather</span>
              <span className="text-emerald-400">• -80% Manual Ops</span>
            </div>
          </div>
        )}

        {project.visualTheme === "ddr5" && (
          <div className="w-full space-y-2">
            <svg viewBox="0 0 320 75" className="w-full h-20">
              <motion.path
                d="M10 45 L45 45 L45 18 L85 18 L85 45 L125 45 L125 18 L170 18 L170 45 L215 45 L215 18 L260 18 L260 45 L310 45"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="2.5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.3 }}
              />
            </svg>
            <div className="flex justify-between text-[10px] font-mono text-slate-300 px-1">
              <span>50+ Timing Scenarios</span>
              <span>20+ Configurable Params</span>
            </div>
          </div>
        )}

        {project.visualTheme === "typing" && (
          <div className="w-full flex flex-col items-center gap-2">
            <div className="rounded-lg border border-blue-400/50 bg-black/60 px-4 py-1.5 text-[11px] font-mono text-white">
              class Game (Abstract • 3 Virtual Methods)
            </div>
            <div className="grid grid-cols-3 gap-2 w-full">
              {["Speed Mode", "Arcade Mode", "Real-Time WPM"].map((m) => (
                <div key={m} className="rounded-lg border border-slate-600/50 bg-black/50 py-2 text-center text-[10px] font-mono text-slate-300">
                  {m}
                </div>
              ))}
            </div>
          </div>
        )}

        {project.visualTheme === "airbnb" && (
          <div className="w-full grid grid-cols-12 gap-2">
            <div className="col-span-7 rounded-xl border border-rose-400/40 bg-rose-500/10 p-3 flex flex-col justify-between h-24">
              <span className="text-[10px] font-mono text-rose-300">LIVE ON VERCEL</span>
              <span className="text-sm font-display font-semibold text-white">React 19 + Vite UI</span>
            </div>
            <div className="col-span-5 flex flex-col gap-2">
              <div className="flex-1 rounded-xl border border-white/15 bg-black/55 p-2 text-[10px] font-mono text-slate-300 flex items-center">
                Photo Lightbox
              </div>
              <div className="flex-1 rounded-xl border border-white/15 bg-black/55 p-2 text-[10px] font-mono text-slate-300 flex items-center">
                Calendar State
              </div>
            </div>
          </div>
        )}

        {project.visualTheme === "rental" && (
          <div className="w-full grid grid-cols-3 gap-2">
            {["Java API", "Entity Logic", "MongoDB"].map((step, i) => (
              <motion.div
                key={step}
                animate={reducedMotion ? undefined : { y: i % 2 === 0 ? [-2, 2, -2] : [2, -2, 2] }}
                transition={{ duration: 2.6, repeat: Infinity }}
                className="rounded-xl border border-emerald-400/35 bg-black/55 p-3 text-center text-[11px] font-mono text-emerald-300"
              >
                {step}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom tech marquee strip */}
      <div className="relative z-10 flex items-center justify-between gap-2 pt-2 border-t border-white/10 text-[10px] font-mono text-slate-400">
        <span className="truncate">{project.technologies.slice(0, 4).join(" • ")}</span>
        <span className="text-slate-200 shrink-0">Click to inspect</span>
      </div>
    </div>
  );
}

export function AnimatedProjectVisual({ project }: { project: ProjectItem }) {
  return <AnimatedDiagram project={project} />;
}
