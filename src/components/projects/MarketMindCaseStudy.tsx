"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Network,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { MARKETMIND_DATA } from "@/data/marketmind";

type TabId = "overview" | "benchmarks" | "platform" | "engineering";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Architecture & Workflow" },
  { id: "benchmarks", label: "6-Arch & ML Benchmarks" },
  { id: "platform", label: "12 Agents, Data & SSE" },
  { id: "engineering", label: "8 GB RAM Opt & Stack" },
];

export function MarketMindCaseStudy() {
  const [tab, setTab] = useState<TabId>("overview");
  const [activeNodeId, setActiveNodeId] = useState<string>("verification");
  const [useCaseIdx, setUseCaseIdx] = useState<number>(0);

  const activeNode =
    MARKETMIND_DATA.architectureNodes.find((n) => n.id === activeNodeId) ??
    MARKETMIND_DATA.architectureNodes[0];

  const activeStep = MARKETMIND_DATA.sonicPulseFlow[useCaseIdx] ?? MARKETMIND_DATA.sonicPulseFlow[0];
  const maxLatency = Math.max(...MARKETMIND_DATA.architectureBenchmarks.map((a) => a.latencySec), 75);

  return (
    <div className="mt-6 space-y-6">
      {/* Honest Deployment & Verification Banner */}
      <div className="rounded-2xl border border-emerald-400/35 bg-emerald-500/8 px-4 py-3 text-xs text-[var(--text-secondary)] leading-relaxed flex items-start gap-2.5">
        <Sparkles className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-mono uppercase tracking-wider text-emerald-300 font-semibold mr-2">
            {MARKETMIND_DATA.tagline}
          </span>
          {MARKETMIND_DATA.statusNote}
        </div>
      </div>

      {/* Case-Study Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-3">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-full px-3.5 py-2 text-xs font-mono transition-all cursor-pointer border ${
              tab === t.id
                ? "bg-emerald-500/20 border-emerald-400/60 text-white shadow-sm shadow-emerald-500/15"
                : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: ARCHITECTURE, PROBLEM/SOLUTION & ILLUSTRATIVE SCENARIO */}
      {tab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-rose-300 mb-2.5">
                <AlertTriangle className="h-3.5 w-3.5" />
                Problem &amp; Engineering Gaps Solved
              </div>
              <ul className="space-y-2">
                {MARKETMIND_DATA.problemPoints.map((pt, i) => (
                  <li key={i} className="text-xs sm:text-sm text-[var(--text-secondary)] flex items-start gap-2 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-rose-400 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 mb-2.5">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Architectural Design Goals
              </div>
              <ul className="space-y-2">
                {MARKETMIND_DATA.objectives.map((pt, i) => (
                  <li key={i} className="text-xs sm:text-sm text-[var(--text-secondary)] flex items-start gap-2 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive LangGraph Pipeline Explorer */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#040a12]/90 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300">
                <GitBranch className="h-3.5 w-3.5" />
                Interactive LangGraph StateGraph (Click any stage)
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-amber-300">
                <RefreshCw className="h-3 w-3" />
                route_after_verify Conditional Replanning Loop
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {MARKETMIND_DATA.architectureNodes.map((node) => {
                const selected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNodeId(node.id)}
                    className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                      selected
                        ? "bg-emerald-500/15 border-emerald-400/70 shadow-md shadow-emerald-500/10"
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
                      {node.id === "deep_research" && (
                        <span className="text-[10px] font-mono text-amber-300">Follow-Up Loop ↺</span>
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

            <div className="rounded-xl border border-emerald-400/30 bg-[var(--bg-glass)] p-4">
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
          </div>

          {/* Differentiator Grid: Chatbot vs RAG vs MarketMind AI */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4">
              <div className="text-[11px] font-mono text-[var(--text-muted)] uppercase">Conventional Chatbot</div>
              <p className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">
                Single-turn text generation from pretrained weights; no tool verification or structured source audit (benchmark unsupported claims: 1, citation accuracy: 0.0).
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4">
              <div className="text-[11px] font-mono text-sky-300 uppercase">Conventional Single RAG</div>
              <p className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">
                Retrieves context once before synthesis, but lacks multi-role decomposition, NetworkX gap discovery, or automated gap follow-up loops.
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4">
              <div className="text-[11px] font-mono text-emerald-300 uppercase">MarketMind Multi-Agent</div>
              <p className="text-xs text-slate-200 mt-2 leading-relaxed">
                Goal-driven StateGraph combining hybrid Qdrant+BM25 RRF, specialist ML tools, SHA-256 citation verification, conflict detection, and conditional follow-up loops.
              </p>
            </div>
          </div>

          {/* Illustrative Business Scenario Stepper (SonicPulse Audio) */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#040a12]/85 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
                <Bot className="h-3.5 w-3.5" />
                SonicPulse Audio • India &lt; ₹2,000 Wireless Earbuds Workflow
              </div>
              <span className="rounded-full border border-amber-400/35 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-mono text-amber-300">
                Illustrative Business Scenario
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {MARKETMIND_DATA.sonicPulseFlow.map((step, i) => (
                <button
                  key={step.stage}
                  type="button"
                  onClick={() => setUseCaseIdx(i)}
                  className={`rounded-full px-3 py-1.5 text-xs font-mono border transition-all cursor-pointer ${
                    useCaseIdx === i
                      ? "bg-cyan-500/20 border-cyan-400/60 text-white"
                      : "bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-white"
                  }`}
                >
                  {step.stage}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Workflow Action</div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                  {activeStep.detail}
                </p>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase text-emerald-300">Verified System Output</div>
                <p className="text-xs sm:text-sm text-white mt-1 leading-relaxed">
                  {activeStep.output}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 6-ARCHITECTURE EVALUATION & ML BENCHMARKS */}
      {tab === "benchmarks" && (
        <div className="space-y-6">
          {/* ML Benchmark Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {MARKETMIND_DATA.mlBenchmarks.map((bm) => (
              <div key={bm.metric} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-4">
                <div className="text-[10px] font-mono uppercase" style={{ color: bm.accent }}>
                  {bm.metric}
                </div>
                <div className="font-display text-xl font-bold text-white mt-1">{bm.value}</div>
                <div className="text-xs font-medium text-[var(--text-primary)] mt-1">{bm.component}</div>
                <p className="text-[11px] text-[var(--text-muted)] mt-1.5 leading-relaxed">{bm.detail}</p>
              </div>
            ))}
          </div>

          {/* Comparative Architecture Visualization + Full 6-Architecture Table */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-4 sm:p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300">
                <BarChart3 className="h-3.5 w-3.5" />
                6-Architecture Comparative Evaluation (Qwen2.5-0.5B-Instruct CPU Container Run)
              </div>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">
                Source: BENCHMARK_RESULTS.md ($0.00 API cost; excludes local compute/electricity)
              </span>
            </div>

            {/* Interactive Comparative Bar Chart */}
            <div className="space-y-3">
              {MARKETMIND_DATA.architectureBenchmarks.map((row) => {
                const widthPct = Math.max(8, Math.round((row.latencySec / maxLatency) * 100));
                const verifiedPass = row.citationAccuracy >= 1 && row.evidenceCoverage >= 1;
                return (
                  <div key={row.architecture} className="rounded-xl border border-[var(--border-subtle)] bg-black/35 p-3 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="font-semibold text-white">
                        {row.label}
                        <span className="ml-2 text-[11px] font-mono font-normal text-[var(--text-muted)]">
                          ({row.modeOrModel})
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                        <span className={verifiedPass ? "text-emerald-300" : "text-rose-300"}>
                          Cit: {row.citationAccuracy.toFixed(1)} • Cov: {row.evidenceCoverage.toFixed(1)}
                        </span>
                        <span className="text-cyan-300">{row.latencySec.toFixed(2)}s</span>
                        <span className="text-slate-400">{row.tokens} tok</span>
                      </div>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800/80 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          verifiedPass
                            ? "bg-gradient-to-r from-emerald-500 to-cyan-400"
                            : "bg-gradient-to-r from-rose-500 to-amber-500"
                        }`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Exact Benchmark Data Table */}
            <div className="overflow-x-auto pt-2 border-t border-[var(--border-subtle)]">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                    <th className="py-2 pr-3">Architecture</th>
                    <th className="py-2 px-2">Task</th>
                    <th className="py-2 px-2">Cit. Acc</th>
                    <th className="py-2 px-2">Coverage</th>
                    <th className="py-2 px-2">Unsupp.</th>
                    <th className="py-2 px-2">Tool OK</th>
                    <th className="py-2 px-2">Latency</th>
                    <th className="py-2 pl-2 text-right">Tokens</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]/40 text-[var(--text-secondary)]">
                  {MARKETMIND_DATA.architectureBenchmarks.map((a) => (
                    <tr key={a.architecture}>
                      <td className="py-2 pr-3 font-sans font-semibold text-white">{a.architecture}</td>
                      <td className="py-2 px-2">{a.taskCompletion}</td>
                      <td className={`py-2 px-2 ${a.citationAccuracy === 1 ? "text-emerald-300 font-semibold" : "text-rose-300"}`}>
                        {a.citationAccuracy.toFixed(1)}
                      </td>
                      <td className={`py-2 px-2 ${a.evidenceCoverage === 1 ? "text-emerald-300 font-semibold" : "text-rose-300"}`}>
                        {a.evidenceCoverage.toFixed(1)}
                      </td>
                      <td className="py-2 px-2">{a.unsupportedClaims}</td>
                      <td className="py-2 px-2">{a.toolSuccess}</td>
                      <td className="py-2 px-2 text-cyan-300">{a.latencySec.toFixed(2)} s</td>
                      <td className="py-2 pl-2 text-right">{a.tokens}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-amber-400/25 bg-amber-500/8 px-3.5 py-2.5 text-[11px] text-[var(--text-secondary)] leading-relaxed">
              <strong className="text-amber-300 font-mono">Experimental Scope Note:</strong> In these local Qwen2.5-0.5B-Instruct benchmarks, deterministic Fixed Multi-Agent achieved lowest latency (9.33 s) while Dynamic Multi-Agent + Iterative verification incurred higher CPU reasoning latency (63.60 s – 71.74 s). Results highlight concrete evidence-traceability vs CPU latency trade-offs within the workspace benchmark rather than universal generalizations.
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 12 RBAC AGENTS, CONNECTORS & 16-VIEW PLATFORM */}
      {tab === "platform" && (
        <div className="space-y-6">
          {/* 12 RBAC Scoped Roles */}
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 mb-3">
              <ShieldCheck className="h-3.5 w-3.5" />
              12 RBAC-Scoped Agent Roles (Enforced Tool Allowlists in backend/security.py)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {MARKETMIND_DATA.rbacAgentRoles.map((r) => (
                <div key={r.role} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-white">{r.role}</span>
                    <span className="text-[10px] font-mono text-cyan-300">{r.phase}</span>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)] mt-1 leading-relaxed">{r.purpose}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {r.allowedTools.map((t) => (
                      <span key={t} className="rounded bg-black/45 border border-white/10 px-1.5 py-0.5 text-[9.5px] font-mono text-emerald-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 10 Fixed Connectors + Honest Status */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-3">
              <Database className="h-3.5 w-3.5" />
              Verified Data Connectors &amp; Provenance Boundaries
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] font-mono text-[var(--text-muted)]">
                    <th className="py-2 pr-3">Connector ID</th>
                    <th className="py-2 px-2">Records</th>
                    <th className="py-2 px-2">Status</th>
                    <th className="py-2 pl-2">Verified Scope / Boundary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]/40 text-[var(--text-secondary)]">
                  {MARKETMIND_DATA.connectors.map((c) => (
                    <tr key={c.id}>
                      <td className="py-2 pr-3 font-mono font-semibold text-white">{c.id}</td>
                      <td className="py-2 px-2 font-mono text-cyan-200">{c.records}</td>
                      <td className="py-2 px-2 font-mono">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] ${
                            c.status === "OK"
                              ? "bg-emerald-500/15 text-emerald-300"
                              : c.status === "Degraded"
                              ? "bg-rose-500/15 text-rose-300"
                              : "bg-sky-500/15 text-sky-300"
                          }`}
                        >
                          {c.status}
                        </span>
                      </td>
                      <td className="py-2 pl-2">{c.scopeNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 16-View Dashboard & Real-Time SSE Streaming */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-300">
                <Network className="h-3.5 w-3.5" />
                16-View Business Intelligence SPA + Server-Sent Events (SSE)
              </div>
              <span className="text-[11px] font-mono text-emerald-300">
                GET /api/v2/investigations/&#123;id&#125;/stream
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {MARKETMIND_DATA.dashboardViews.map((v, i) => (
                <span key={v} className="rounded-lg border border-[var(--border-subtle)] bg-black/35 px-2.5 py-1 text-[11px] font-mono text-slate-200">
                  <span className="text-emerald-400 mr-1">{String(i + 1).padStart(2, "0")}.</span>
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 8 GB RAM / DOCKER OPTIMIZATION, FULL STACK & VERIFIED TESTS */}
      {tab === "engineering" && (
        <div className="space-y-6">
          {/* Before / After Hardware Optimization */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300">
                <Cpu className="h-3.5 w-3.5" />
                8 GB RAM Laptop / 3.677 GiB Docker Optimization Benchmarks (lightweight Profile)
              </div>
              <span className="text-[11px] font-mono text-emerald-300">
                Container: agenticproject-marketmind-1
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] font-mono text-[var(--text-muted)]">
                    <th className="py-2 pr-3">Metric</th>
                    <th className="py-2 px-2">Before</th>
                    <th className="py-2 px-2">After (lightweight)</th>
                    <th className="py-2 pl-2 text-right">Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]/40">
                  {MARKETMIND_DATA.hardwareBenchmarks.map((row) => (
                    <tr key={row.metric}>
                      <td className="py-2 pr-3 font-medium text-white">
                        {row.metric}
                        <div className="text-[11px] font-normal text-[var(--text-muted)]">{row.note}</div>
                      </td>
                      <td className="py-2 px-2 font-mono text-rose-300">{row.before}</td>
                      <td className="py-2 px-2 font-mono font-semibold text-emerald-300">{row.after}</td>
                      <td className="py-2 pl-2 font-mono text-right text-cyan-300">{row.delta}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Complete Verified Tech Stack */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-300 mb-3">
              <Layers className="h-3.5 w-3.5" />
              Verified Implementation Technology Stack
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MARKETMIND_DATA.techStack.map((grp) => (
                <div key={grp.group}>
                  <div className="text-[11px] font-mono text-[var(--text-muted)] mb-1.5">{grp.group}</div>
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

          {/* Verified Tests & Honest Limitations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 mb-2">
                <Activity className="h-3.5 w-3.5" />
                Executed Verification &amp; Test Suites
              </div>
              <ul className="space-y-2">
                {MARKETMIND_DATA.verifiedTestsAndLimits.tests.map((t, i) => (
                  <li key={i} className="text-xs text-[var(--text-secondary)] flex items-start gap-2 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 mb-2">
                <AlertTriangle className="h-3.5 w-3.5" />
                Documented Limitations &amp; Scope Boundaries
              </div>
              <ul className="space-y-2">
                {MARKETMIND_DATA.verifiedTestsAndLimits.limitations.map((l, i) => (
                  <li key={i} className="text-xs text-[var(--text-secondary)] flex items-start gap-2 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" />
                    <span>{l}</span>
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
