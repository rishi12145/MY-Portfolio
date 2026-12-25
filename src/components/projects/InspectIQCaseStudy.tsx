"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { INSPECTIQ_DATA } from "@/data/inspectiq";

type TabId = "overview" | "agentic" | "benchmarks" | "stack";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview & Architecture" },
  { id: "agentic", label: "Agentic AI (13 Tools)" },
  { id: "benchmarks", label: "Benchmarks & CPU Parity" },
  { id: "stack", label: "Data, Stack & Roadmap" },
];

export function InspectIQCaseStudy() {
  const [tab, setTab] = useState<TabId>("overview");
  const [activeNodeId, setActiveNodeId] = useState<string>("fusion");
  const [scenarioId, setScenarioId] = useState<string>("ambiguous");

  const activeNode =
    INSPECTIQ_DATA.architectureNodes.find((n) => n.id === activeNodeId) ??
    INSPECTIQ_DATA.architectureNodes[0];

  const activeScenario =
    INSPECTIQ_DATA.illustrativeScenarios.find((s) => s.id === scenarioId) ??
    INSPECTIQ_DATA.illustrativeScenarios[0];

  return (
    <div className="mt-6 space-y-6">
      {/* Prototype & Verification Transparency Banner */}
      <div className="rounded-2xl border border-cyan-400/30 bg-cyan-500/8 px-4 py-3 text-xs text-[var(--text-secondary)] leading-relaxed flex items-start gap-2.5">
        <Sparkles className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-mono uppercase tracking-wider text-cyan-300 font-semibold mr-2">
            {INSPECTIQ_DATA.tagline}
          </span>
          {INSPECTIQ_DATA.statusNote}
        </div>
      </div>

      {/* Case-Study Sub-Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-3">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-full px-3.5 py-2 text-xs font-mono transition-all cursor-pointer border ${
              tab === t.id
                ? "bg-cyan-500/20 border-cyan-400/60 text-white shadow-sm shadow-cyan-500/15"
                : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW & INTERACTIVE ARCHITECTURE DIAGRAM */}
      {tab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-rose-300 mb-2.5">
                <AlertTriangle className="h-3.5 w-3.5" />
                Problem Statement
              </div>
              <ul className="space-y-2">
                {INSPECTIQ_DATA.problemPoints.map((pt, i) => (
                  <li key={i} className="text-xs sm:text-sm text-[var(--text-secondary)] flex items-start gap-2 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-rose-400 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2.5">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Core Engineering Objectives
              </div>
              <ul className="space-y-2">
                {INSPECTIQ_DATA.objectives.map((pt, i) => (
                  <li key={i} className="text-xs sm:text-sm text-[var(--text-secondary)] flex items-start gap-2 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Architecture Flow Diagram with Feedback Loop */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#040814]/85 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-blue)]">
                <GitBranch className="h-3.5 w-3.5" />
                Interactive System Architecture (Click any stage)
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-300">
                <RefreshCw className="h-3 w-3" />
                Agentic Feedback Loop (C1–C5 Re-inspection)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {INSPECTIQ_DATA.architectureNodes.map((node) => {
                const selected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNodeId(node.id)}
                    className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                      selected
                        ? "bg-blue-500/18 border-cyan-400/70 shadow-md shadow-cyan-500/10"
                        : "bg-[var(--bg-secondary)]/80 border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-black/50 border border-white/10"
                        style={{ color: node.accent }}
                      >
                        Stage {node.step}
                      </span>
                      {node.id === "agent" && (
                        <span className="text-[10px] font-mono text-emerald-300">Loops Back ↺</span>
                      )}
                    </div>
                    <div className="font-display text-sm font-semibold text-[var(--text-primary)] mt-2">
                      {node.title}
                    </div>
                    <div className="text-[11px] font-mono text-[var(--text-muted)] mt-0.5 truncate">
                      {node.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Node Detail Box */}
            <div className="rounded-xl border border-cyan-400/30 bg-[var(--bg-glass)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="font-display text-base font-semibold text-white">
                  {activeNode.step}. {activeNode.title}
                </div>
                <span className="text-xs font-mono" style={{ color: activeNode.accent }}>
                  {activeNode.subtitle}
                </span>
              </div>
              <ul className="space-y-1.5">
                {activeNode.details.map((line, i) => (
                  <li key={i} className="text-xs sm:text-sm text-[var(--text-secondary)] flex items-start gap-2 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: activeNode.accent }} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Fusion & Calibration Equation */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="font-mono text-cyan-200">
                s = sigmoid(w1 · x1 + w2 · x2 + b) &nbsp;|&nbsp; w1 = 1.1062, w2 = 0.3552, b = -3.0169
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">
                Transformed evidence features • 151 calibration entries • Binary thr (0.2362) separate from 3-way policy
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: AGENTIC AI, 13 TOOLS & 3-TIER MEMORY */}
      {tab === "agentic" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-violet-400/35 bg-violet-500/10 p-4 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            <div className="font-mono text-xs uppercase tracking-wider text-violet-300 mb-1">
              Stateful LangGraph Investigation Workflow
            </div>
            A stateful LangGraph investigation engine (13 nodes, 13 specialized tools, 6 conditional routers, max 12-step budget with monotonic deadlines &amp; cancellation guards) orchestrating deterministic offline routing over visual evidence memory. External LLM interface exists in code but was disabled during verified runs.
          </div>

          {/* Interactive Illustrative Decision Scenarios */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#040814]/85 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
                <Bot className="h-3.5 w-3.5" />
                Decision Policy Simulator
              </div>
              <span className="rounded-full border border-amber-400/35 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-mono text-amber-300">
                Illustrative Scenarios
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {INSPECTIQ_DATA.illustrativeScenarios.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setScenarioId(sc.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-mono border transition-all cursor-pointer ${
                    scenarioId === sc.id
                      ? "bg-blue-500/20 border-blue-400/60 text-white"
                      : "bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-white"
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-mono font-bold text-black"
                    style={{ backgroundColor: activeScenario.outcomeColor }}
                  >
                    {activeScenario.outcome}
                  </span>
                  <span className="font-display text-sm font-semibold text-white">
                    {activeScenario.label}
                  </span>
                </div>
                <span className="text-xs font-mono text-[var(--accent-blue)]">
                  {activeScenario.viewsChecked}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {activeScenario.summary}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[var(--border-subtle)]">
                {activeScenario.trace.map((step, i) => (
                  <div key={i} className="text-[11px] font-mono text-slate-300 rounded-lg bg-black/40 border border-white/10 px-3 py-2">
                    <span className="text-cyan-400 mr-1.5">{i + 1}.</span>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 13 Specialized Investigation Tools */}
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-blue)] mb-3">
              <Wrench className="h-3.5 w-3.5" />
              13 Specialized Investigation Tools
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {INSPECTIQ_DATA.agentTools.map((tool) => (
                <div
                  key={tool.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-3"
                >
                  <div className="text-xs font-display font-semibold text-[var(--text-primary)]">
                    <span className="font-mono text-cyan-400 mr-1.5">
                      {String(tool.id).padStart(2, "0")}.
                    </span>
                    {tool.name}
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)] mt-1 leading-relaxed">
                    {tool.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Three-Tier Memory Architecture */}
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-3">
              <Database className="h-3.5 w-3.5" />
              Three-Tier Evidence &amp; Reference Memory
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {INSPECTIQ_DATA.memoryTiers.map((m) => (
                <div
                  key={m.tier}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-4"
                >
                  <div className="font-display text-sm font-semibold text-white">{m.tier}</div>
                  <div className="text-[11px] font-mono text-cyan-400 mt-0.5">{m.storage}</div>
                  <p className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">
                    {m.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BENCHMARKS, OPERATIONAL RESULTS & CPU PARITY */}
      {tab === "benchmarks" && (
        <div className="space-y-6">
          {/* V1 vs V2 Improvements */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-blue)]">
                <Activity className="h-3.5 w-3.5" />
                V1 vs V2 Custom Real-IAD Evaluation (720 Products • 3,599 Views)
              </div>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">
                Custom grouped split (not official Real-IAD leaderboard)
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] font-mono text-[var(--text-muted)]">
                    <th className="py-2 pr-3">Metric</th>
                    <th className="py-2 px-3">V1 Baseline</th>
                    <th className="py-2 px-3">V2 Optimized</th>
                    <th className="py-2 pl-3 text-right">Change</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]/50">
                  {INSPECTIQ_DATA.v1VsV2Metrics.map((row) => (
                    <tr key={row.metric}>
                      <td className="py-2 pr-3 font-medium text-[var(--text-primary)]">{row.metric}</td>
                      <td className="py-2 px-3 font-mono text-[var(--text-muted)]">{row.v1}</td>
                      <td className="py-2 px-3 font-mono font-semibold text-cyan-300">{row.v2}</td>
                      <td className="py-2 pl-3 font-mono text-right text-emerald-300">{row.delta}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* V2 Branch Trade-off Table + 720-Product Operational Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-4">
              <div className="text-xs font-mono uppercase tracking-wider text-violet-300 mb-2">
                V2 Model Trade-Offs (Single Branch vs Fusion)
              </div>
              <p className="text-[11px] text-[var(--text-muted)] mb-3 leading-relaxed">
                Fusion achieved the highest AUROC (96.17%), AP (96.66%), and recall (97.22%); YOLO-only achieved higher precision (77.53%) and F1 (85.71%).
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[11px] font-mono">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                      <th className="py-1.5 pr-2">Scorer</th>
                      <th className="py-1.5 px-1.5">AUROC</th>
                      <th className="py-1.5 px-1.5">Prec</th>
                      <th className="py-1.5 px-1.5">Rec</th>
                      <th className="py-1.5 px-1.5">F1</th>
                      <th className="py-1.5 pl-1.5 text-right">Missed</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]/40 text-[var(--text-secondary)]">
                    {INSPECTIQ_DATA.v2BranchComparison.map((b) => (
                      <tr key={b.name}>
                        <td className="py-2 pr-2 font-sans font-medium text-white">{b.name}</td>
                        <td className="py-2 px-1.5">{b.auroc}</td>
                        <td className="py-2 px-1.5">{b.precision}</td>
                        <td className="py-2 px-1.5">{b.recall}</td>
                        <td className="py-2 px-1.5">{b.f1}</td>
                        <td className="py-2 pl-1.5 text-right">{b.missed}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-4">
              <div className="text-xs font-mono uppercase tracking-wider text-emerald-300 mb-2">
                Three-Way Policy (720 Products)
              </div>
              <table className="w-full text-center text-xs font-mono mb-3">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                    <th className="py-1.5 text-left">Ground Truth</th>
                    <th className="py-1.5 text-emerald-300">PASS</th>
                    <th className="py-1.5 text-rose-300">REJECT</th>
                    <th className="py-1.5 text-amber-300">REVIEW</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]/40">
                  <tr>
                    <td className="py-2 text-left text-[var(--text-primary)]">Normal (360)</td>
                    <td className="py-2 text-emerald-300 font-semibold">41</td>
                    <td className="py-2 text-rose-300">22</td>
                    <td className="py-2 text-amber-300">297</td>
                  </tr>
                  <tr>
                    <td className="py-2 text-left text-[var(--text-primary)]">Defective (360)</td>
                    <td className="py-2 text-emerald-300 font-semibold">0</td>
                    <td className="py-2 text-rose-300 font-semibold">312</td>
                    <td className="py-2 text-amber-300">48</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                52.08% automatic decision coverage (0 defective auto-passes observed in this split); 47.92% manual review rate reflects conservative uncertainty gating rather than zero future risk.
              </p>
            </div>
          </div>

          {/* 8 GB Laptop CPU Validation & Performance */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300">
                <Cpu className="h-3.5 w-3.5" />
                Controlled Local CPU Validation (8 GB RAM • 2 Cores / 4 Threads • 60 Products / 300 Images)
              </div>
              <span className="text-[11px] font-mono text-emerald-300">
                Reproducibility parity (not 100% accuracy)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {INSPECTIQ_DATA.cpuBenchmarks.map((item) => (
                <div key={item.label} className="rounded-xl border border-[var(--border-subtle)] bg-black/40 p-3">
                  <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
                    {item.label}
                  </div>
                  <div className="font-display text-lg font-semibold text-white mt-0.5">
                    {item.value}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{item.note}</div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-black/35 px-3.5 py-2.5 text-[11px] font-mono text-slate-300">
              Runtime optimizations: MAX_INFERENCE_WORKERS=1 • INFERENCE_BATCH_SIZE=1 • MEMORY_BANK_CACHE_SIZE=4 • MATCHING_CHUNK_SIZE=512 • TORCH_NUM_THREADS=2 • Float16 Banks
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: DATASET, CHALLENGES, STACK & ROADMAP */}
      {tab === "stack" && (
        <div className="space-y-6">
          {/* Dataset Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {INSPECTIQ_DATA.datasetStats.map((d) => (
              <div key={d.label} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-4">
                <div className="text-[10px] font-mono uppercase text-cyan-300">{d.label}</div>
                <div className="font-display text-lg font-semibold text-white mt-0.5">{d.value}</div>
                <div className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">{d.sub}</div>
              </div>
            ))}
          </div>

          {/* 8 Engineering Challenges & Solutions */}
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-blue)] mb-3">
              <ShieldCheck className="h-3.5 w-3.5" />
              Key Engineering Challenges &amp; Solutions
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {INSPECTIQ_DATA.challenges.map((c) => (
                <div key={c.challenge} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-3.5">
                  <div className="text-xs font-semibold text-white">{c.challenge}</div>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">{c.solution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Complete Categorized Technology Stack */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-300 mb-3">
              <Layers className="h-3.5 w-3.5" />
              Complete Engineering Technology Stack (34 Python + 3 FE Unit Tests Verified)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INSPECTIQ_DATA.fullTechStack.map((grp) => (
                <div key={grp.group}>
                  <div className="text-[11px] font-mono text-[var(--text-muted)] mb-1.5">
                    {grp.group}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {grp.items.map((tech) => (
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

          {/* Limitations & Future Work */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4">
              <div className="text-xs font-mono uppercase tracking-wider text-amber-300 mb-2">
                Current Limitations
              </div>
              <ul className="space-y-1.5">
                {INSPECTIQ_DATA.limitationsAndRoadmap.limitations.map((lim, i) => (
                  <li key={i} className="text-xs text-[var(--text-secondary)] flex items-start gap-2 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" />
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4">
              <div className="text-xs font-mono uppercase tracking-wider text-emerald-300 mb-2">
                Ongoing &amp; Planned Future Development
              </div>
              <ul className="space-y-1.5">
                {INSPECTIQ_DATA.limitationsAndRoadmap.roadmap.map((item, i) => (
                  <li key={i} className="text-xs text-[var(--text-secondary)] flex items-start gap-2 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
