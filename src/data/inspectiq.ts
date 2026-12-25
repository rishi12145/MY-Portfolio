export interface InspectIQArchNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  accent: string;
  details: string[];
}

export interface InspectIQTool {
  id: number;
  name: string;
  role: string;
}

export interface InspectIQScenario {
  id: string;
  label: string;
  outcome: "PASS" | "REVIEW" | "REJECT";
  outcomeColor: string;
  viewsChecked: string;
  summary: string;
  trace: string[];
}

export const INSPECTIQ_DATA = {
  tagline: "From defect detection to evidence-driven decisions.",
  statusNote:
    "Independent Research & Full-Stack AI Engineering Prototype • Custom product-grouped Real-IAD evaluation protocol (Phase 3C E2E UI verification ongoing; public repository link preserved without claiming full app source release or commercial deployment).",
  problemPoints: [
    "Manual visual inspection faces fatigue, inconsistent judgments, and high operational cost at scale.",
    "Supervised detectors alone catch learned defect classes accurately but struggle with unfamiliar visual deviations.",
    "Unsupervised anomaly models detect out-of-distribution shifts but often over-flag harmless surface variations.",
    "Single-angle captures miss defects visible only from complementary camera perspectives (C1–C5) or suffer from blur/exposure clipping.",
  ],
  objectives: [
    "Unify supervised localization (YOLO11s) and patch-level anomaly scoring (WideResNet50-2) via calibrated logistic fusion.",
    "Evaluate up to five camera angles per product before committing PASS, REJECT, or REVIEW decisions.",
    "Orchestrate deterministic stateful investigation, normal reference retrieval, and human escalation via LangGraph.",
    "Deliver reproducible CPU inference on an 8 GB RAM consumer laptop without losing Kaggle evaluation parity.",
  ],
  architectureNodes: [
    {
      id: "capture",
      step: "01",
      title: "Multi-View Input & Quality Gate",
      subtitle: "C1–C5 Views • 256×256 Check",
      accent: "#38bdf8",
      details: [
        "Accepts up to 5 camera views (C1–C5) per physical product across 30 industrial categories.",
        "Measures grayscale Laplacian sharpness & exposure clipping at 256×256 resolution before relying on visual predictions.",
        "Low-quality or missing views flag reliability warnings for investigation or human escalation.",
      ],
    },
    {
      id: "yolo",
      step: "02A",
      title: "Branch A: YOLO11s Detector",
      subtitle: "640×640 • 9.43M Params",
      accent: "#22d3ee",
      details: [
        "Ultralytics / PyTorch single-class detector ('defect') trained up to 50 epochs on Kaggle GPU.",
        "Upgraded from V1 (2.60M params, 51.02% mAP@50) to V2 (9.43M params, 57.55% mAP@50, 32.48% mAP@50:95).",
        "Provides spatial defect bounding boxes, detection confidences (0.001 floor, max 50), and localization overlays.",
      ],
    },
    {
      id: "anomaly",
      step: "02B",
      title: "Branch B: WideResNet50-2 Patch Memory",
      subtitle: "150 Feature Banks • 784×1536",
      accent: "#a855f7",
      details: [
        "PatchCore-inspired frozen WideResNet50-2 extracting L2+L3 embeddings (1536-d L2-normalized patches at 224×224).",
        "Compares incoming patches via chunked k-NN (chunk=512, top-k=5) against 150 Float16 category-camera banks (6,000 normal refs).",
        "Generates pixel anomaly heatmaps and retrieves closest visual normal reference thumbnails.",
      ],
    },
    {
      id: "fusion",
      step: "03",
      title: "Calibrated Logistic Fusion",
      subtitle: "s = sigmoid(1.106·x1 + 0.355·x2 − 3.017)",
      accent: "#60a5fa",
      details: [
        "Out-of-fold calibrated logistic fusion over transformed detector & normalized anomaly evidence (x1, x2).",
        "Configured with 151 calibration entries (1 global + 150 category-camera profiles) and validation-derived F2 thresholds.",
        "Raises V2 Fusion AUROC to 96.17% and Recall to 97.22% (binary threshold 0.2362 separate from operational PASS/REJECT/REVIEW gates).",
      ],
    },
    {
      id: "agent",
      step: "04",
      title: "LangGraph Investigation Loop",
      subtitle: "13 Nodes • 13 Tools • 6 Conditional Routers",
      accent: "#34d399",
      details: [
        "Stateful deterministic offline routing engine with a 12-step budget, monotonic deadline checks, and cancellation safeguards.",
        "Detects model disagreement or borderline scores and loops back to inspect extra views (C1–C5) or retrieve normal references.",
        "Prevents unverified automatic PASS outcomes upon timeout; external LLM planning interface exists but was disabled during verified runs.",
      ],
    },
    {
      id: "output",
      step: "05",
      title: "Three-Way Policy & Platform",
      subtitle: "PASS / REJECT / REVIEW • FastAPI + SQLite",
      accent: "#fbbf24",
      details: [
        "Assigns category-aware PASS, REJECT (with early termination on high-confidence defect), or human REVIEW outcome.",
        "Persists inspections, camera_health_logs, agent_traces, reports, and agent_checkpoints in SQLite.",
        "Exposes 13+ REST endpoints (/api/health, /api/models/status, /api/metrics, /api/agent/capabilities, etc.) consumed by React + Vite + Recharts UI.",
      ],
    },
  ] as InspectIQArchNode[],
  agentTools: [
    { id: 1, name: "Image Quality Assessment", role: "Measures Laplacian blur, exposure clipping & view reliability" },
    { id: 2, name: "Defect Detection", role: "Runs YOLO11s 640×640 localization & box confidence extraction" },
    { id: 3, name: "Anomaly Analysis", role: "Scores L2+L3 WideResNet50-2 patches against camera bank" },
    { id: 4, name: "Score Fusion", role: "Applies calibrated logistic regression & category-camera scaling" },
    { id: 5, name: "Visual Reference Retrieval", role: "Fetches closest normal product references from 6,000 indexed images" },
    { id: 6, name: "Region Investigation", role: "Examines localized bounding crops & peak anomaly clusters" },
    { id: 7, name: "Additional View Inspection", role: "Requests complementary C1–C5 angles when confidence is ambiguous" },
    { id: 8, name: "Model Disagreement Analysis", role: "Resolves conflict when YOLO and anomaly scores diverge" },
    { id: 9, name: "Historical Inspection Lookup", role: "Queries prior product & category outcomes in SQLite storage" },
    { id: 10, name: "Statistical Drift Detection", role: "Evaluates shifts in camera or score distributions when history suffices" },
    { id: 11, name: "Capture Requests", role: "Flags re-capture requirements on corrupted or obscured angles" },
    { id: 12, name: "Human Escalation", role: "Routes unresolved ambiguity or poor-quality cases to REVIEW queue" },
    { id: 13, name: "Report Generation", role: "Compiles traceable evidence, heatmaps & rationale JSON/UI summaries" },
  ] as InspectIQTool[],
  memoryTiers: [
    {
      tier: "Tier 1 • Working Evidence Memory",
      storage: "In-Graph Stateful Context",
      description:
        "Tracks processed vs remaining C1–C5 views, raw/fused scores, camera quality flags, tool actions, and active disagreements across investigation steps.",
    },
    {
      tier: "Tier 2 • Persistent Investigation Memory",
      storage: "SQLite (5 Tables)",
      description:
        "Persists inspections, camera_health_logs, agent_traces, reports, and agent_checkpoints for auditable execution history and drift queries.",
    },
    {
      tier: "Tier 3 • Visual Reference Memory",
      storage: "150 Float16 NPZ Banks (6,000 Refs)",
      description:
        "Stores 1,920 patch embeddings + 40 reference image embeddings per category-view bank for k-NN visual similarity retrieval (not an LLM vector RAG).",
    },
  ],
  illustrativeScenarios: [
    {
      id: "normal",
      label: "Normal Product",
      outcome: "PASS",
      outcomeColor: "#10b981",
      viewsChecked: "5 of 5 views verified",
      summary: "Low fused defect probability across required views with clean Laplacian sharpness and consistent normal reference match.",
      trace: [
        "Quality Check -> C1–C5 pass blur & exposure thresholds",
        "YOLO11s + WideResNet50-2 -> Both branches report nominal structure below lower gate",
        "Calibrated Fusion -> Evidence consistent across all required perspectives",
        "Policy Finalization -> Auto-PASS logged with trace & nearest normal reference",
      ],
    },
    {
      id: "defective",
      label: "Defective Component",
      outcome: "REJECT",
      outcomeColor: "#f43f5e",
      viewsChecked: "Early exit on C2/C3",
      summary: "Strong defect localization confirmed by anomalous patch distance triggers category rejection gate without needing remaining views.",
      trace: [
        "Quality Check -> C2 frame sharp; passes optical pre-screen",
        "Branch A (YOLO11s) -> High-confidence defect box localized on component",
        "Branch B (WideResNet50-2) -> High top-5 patch distance confirming surface deviation",
        "Policy Gate -> Exceeds upper rejection gate; early-terminate REJECT with evidence crop",
      ],
    },
    {
      id: "ambiguous",
      label: "Ambiguous Evidence",
      outcome: "REVIEW",
      outcomeColor: "#f59e0b",
      viewsChecked: "Multi-view escalation (5 views)",
      summary: "YOLO detector and WideResNet50-2 anomaly evidence disagree near the gray zone; agent requests extra angles before human escalation.",
      trace: [
        "Model Disagreement Tool -> Low YOLO signal vs elevated anomaly rank in C1",
        "Additional View Tool -> Inspects C2, C3, C4, C5 and retrieves closest normal reference",
        "Region Investigation -> Signal remains between category PASS and REJECT gates",
        "Human Escalation Tool -> Conservative REVIEW assignment with structured evidence packet",
      ],
    },
    {
      id: "poor-quality",
      label: "Low-Quality Camera",
      outcome: "REVIEW",
      outcomeColor: "#f59e0b",
      viewsChecked: "Quality flag triggered",
      summary: "Excessive blur or exposure clipping prevents trustworthy automatic PASS or REJECT even when initial scores look quiet.",
      trace: [
        "Image Quality Assessment -> Laplacian variance below reliability floor on primary angle",
        "Capture Request Tool -> Flags view degradation in camera_health_logs",
        "Additional View Check -> Insufficient reliable visual confirmation",
        "Safeguard -> Prevents automatic PASS; escalates to human REVIEW",
      ],
    },
    {
      id: "missing-view",
      label: "Missing Camera Angle",
      outcome: "REVIEW",
      outcomeColor: "#f59e0b",
      viewsChecked: "Incomplete set (< required)",
      summary: "When required camera views are absent and visible views remain clean, policy avoids blind approval and requests inspection.",
      trace: [
        "Input Validator -> Detects missing expected camera perspective(s)",
        "Available Views Check -> Visible views contain no high-confidence defect for early reject",
        "Uncertainty Handler -> Insufficient coverage to satisfy multi-view PASS gate",
        "Policy Gate -> Escalates to REVIEW with missing-view audit note",
      ],
    },
  ] as InspectIQScenario[],
  v1VsV2Metrics: [
    { metric: "Fusion AUROC", v1: "90.16%", v2: "96.17%", delta: "+6.01 pp" },
    { metric: "Fusion Average Precision", v1: "92.79%", v2: "96.66%", delta: "+3.87 pp" },
    { metric: "Fusion Recall", v1: "85.28%", v2: "97.22%", delta: "+11.94 pp" },
    { metric: "Fusion F1-Score", v1: "78.82%", v2: "83.73%", delta: "+4.91 pp" },
    { metric: "Fusion F2-Score", v1: "82.57%", v2: "91.34%", delta: "+8.77 pp" },
    { metric: "YOLO mAP@50", v1: "51.02%", v2: "57.55%", delta: "+6.53 pp" },
    { metric: "YOLO mAP@50:95", v1: "28.09%", v2: "32.48%", delta: "+4.39 pp" },
    { metric: "Manual Review Rate", v1: "53.33%", v2: "47.92%", delta: "-5.41 pp" },
    { metric: "Normal Auto-Rejections", v1: "42", v2: "22", delta: "-47.6%" },
    { metric: "Missed Defects (Binary)", v1: "53", v2: "10", delta: "-81.1%" },
  ],
  v2BranchComparison: [
    { name: "YOLO11s Only", auroc: "95.25%", ap: "95.50%", precision: "77.53%", recall: "95.83%", f1: "85.71%", f2: "91.51%", missed: "15", falsePos: "100" },
    { name: "WideResNet Anomaly Only", auroc: "82.55%", ap: "84.63%", precision: "59.45%", recall: "90.83%", f1: "71.87%", f2: "82.16%", missed: "33", falsePos: "223" },
    { name: "Calibrated Logistic Fusion", auroc: "96.17%", ap: "96.66%", precision: "73.53%", recall: "97.22%", f1: "83.73%", f2: "91.34%", missed: "10", falsePos: "126" },
  ],
  cpuBenchmarks: [
    { label: "Mean Total / Image", value: "677.32 ms", note: "Median 678.57 ms • p95 803.70 ms" },
    { label: "YOLO Inference", value: "303.79 ms", note: "CPU-only 640×640 single-worker" },
    { label: "WRN Feature + Match", value: "353.78 ms", note: "254.54 ms CNN + 99.24 ms k-NN" },
    { label: "Kaggle Decision Parity", value: "60 / 60", note: "100% agreement • max score diff 7.71e-06" },
    { label: "5-View Warm Flow", value: "~3.4 s", note: "444.96 MB avg RSS • 889.02 MB peak" },
    { label: "Quality + Fusion Cost", value: "4.51 ms", note: "4.48 ms quality + 0.03 ms fusion" },
  ],
  datasetStats: [
    { label: "Usable Images", value: "19,198", sub: "From 19,200 selected Real-IAD manifest entries (2 bad masks excluded)" },
    { label: "Categories & Views", value: "30 × 5", sub: "PCB, Audio Jack, Button Battery, Regulator, SIM Card Set & 25 more (C1–C5)" },
    { label: "Split Discipline", value: "11,999 / 3,600 / 3,599", sub: "Product-grouped train/val/test preventing same-product view leakage" },
    { label: "Test Physical Products", value: "720 Products", sub: "360 normal + 360 defective • 7,363 boxes • 0 integrity/split mismatches" },
  ],
  challenges: [
    {
      challenge: "Scarce Representative Defect Coverage",
      solution: "Fused supervised YOLO11s localization with PatchCore-inspired WideResNet50-2 normal-reference scoring across 150 memory banks.",
    },
    {
      challenge: "Single-View Blind Spots",
      solution: "Designed a C1–C5 multi-view decision policy evaluating complementary angles before concluding inspection.",
    },
    {
      challenge: "Conflicting Detector vs Anomaly Predictions",
      solution: "Built a calibrated logistic regression fusion model plus a stateful LangGraph agent that investigates disagreements.",
    },
    {
      challenge: "Blurry or Poorly Exposed Captures",
      solution: "Added 256×256 grayscale Laplacian sharpness & exposure clipping gates so low-quality frames never auto-PASS.",
    },
    {
      challenge: "8 GB RAM Laptop Execution Constraints",
      solution: "Engineered lazy loading, Float16 banks, chunked k-NN (512), LRU bank cache (size=4), single-worker inference & thread capping (TORCH=2).",
    },
    {
      challenge: "Cross-Hardware Reproducibility (GPU to CPU)",
      solution: "Built parity validation across 60 real products (300 views), confirming 60/60 decision agreement with max delta 7.71e-06.",
    },
    {
      challenge: "Opaque Black-Box Rejections",
      solution: "Paired decisions with YOLO boxes, WideResNet heatmaps, normal reference matches, and SQLite agent execution traces.",
    },
    {
      challenge: "Risk of Physical Product Data Leakage",
      solution: "Grouped all camera perspectives by physical product ID prior to splitting, verified zero split mismatches or leakage.",
    },
  ],
  fullTechStack: [
    { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL"] },
    { group: "Deep Learning & Vision", items: ["PyTorch", "Torchvision", "Ultralytics", "YOLO11s", "WideResNet50-2", "OpenCV", "Pillow", "Patch Anomaly Heatmaps"] },
    { group: "ML Calibration & Fusion", items: ["Scikit-learn", "Logistic Regression", "Out-of-Fold Calibration", "F2 Threshold Tuning", "Chunked k-NN Matching", "NumPy", "SciPy", "Pandas"] },
    { group: "Agentic AI", items: ["LangGraph", "13 Specialized Tools", "6 Conditional Routers", "3-Tier Evidence Memory", "Persistent Checkpointing", "Human-in-the-Loop Escalation"] },
    { group: "Backend, Frontend & Storage", items: ["FastAPI", "Uvicorn", "Pydantic", "React", "Vite", "Recharts", "SQLite (5 Tables)", "Float16 NPZ Feature Banks"] },
    { group: "DevOps & Testing", items: ["Docker", "Docker Compose", "Pytest (34 Passed)", "Vitest (3 Passed)", "Parity & Manifest Checks", "Windows 8GB CPU Validation"] },
  ],
  limitationsAndRoadmap: {
    limitations: [
      "47.92% manual review rate on the 720-product test split leaves room for tighter threshold calibration to increase auto-coverage safely.",
      "Controlled local fresh-image CPU parity covers a 60-product (300-image) stratified sample rather than all 720 test products.",
      "External LLM planning/explanation interface is wired in the architecture but remained disabled in verified offline runs (deterministic routing active).",
      "Dedicated zero-shot unseen defect generalization and real factory-floor camera hardware shifts remain to be benchmarked; Phase 3C E2E UI checks are ongoing.",
    ],
    roadmap: [
      "Enable evidence-grounded LLM planning and natural-language inspection explanations behind strict hallucination guardrails.",
      "Export ONNX/quantized runtimes and compress memory banks to shrink CPU inference latency and reduce the 47.92% review rate.",
      "Complete Phase 3C E2E frontend verification and extend parity checks across the full 720-product test partition.",
      "Incorporate active human-reviewer feedback loops for domain-specific threshold refinement across manufacturing lines.",
    ],
  },
};
