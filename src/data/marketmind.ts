export interface MarketMindArchNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  accent: string;
  details: string[];
}

export interface MarketMindAgentRole {
  role: string;
  phase: "Planning" | "Discovery" | "Specialist" | "Verification & Follow-up" | "Strategy";
  allowedTools: string[];
  purpose: string;
}

export interface MarketMindArchBenchmark {
  architecture: string;
  label: string;
  modeOrModel: string;
  taskCompletion: string;
  citationAccuracy: number;
  evidenceCoverage: number;
  unsupportedClaims: number;
  toolSuccess: string;
  latencySec: number;
  tokens: number;
  cost: string;
}

export interface MarketMindHardwareRow {
  metric: string;
  before: string;
  after: string;
  delta: string;
  note: string;
}

export interface MarketMindConnector {
  id: string;
  source: string;
  records: string;
  status: "OK" | "Degraded" | "Isolated Demo";
  scopeNote: string;
}

export const MARKETMIND_DATA = {
  tagline: "From market signals to strategic decisions — powered by Agentic AI.",
  statusNote:
    "Verified Docker Containerized Prototype (http://127.0.0.1:8765 local deployment) • Tested end-to-end with offline Qwen2.5-0.5B-Instruct fallback, Qdrant, NetworkX KG, DistilBERT, and SQLite persistence; external cloud APIs (Gemini/OpenAI) supported via credential vault.",
  problemPoints: [
    "Market signals sit scattered across product catalogs, historical listings, news feeds, community forums, and scattered reviews.",
    "Standard BI dashboards display static charts but cannot decompose a business question, query external sources, or verify conflicting claims.",
    "Single-pass LLMs frequently fabricate statistics or cite unverified URLs without source traceability.",
    "Running multi-model NLP (LLM + embeddings + sentiment classifier) on an 8 GB RAM / 3.677 GiB Docker host risks OOM thrashing and budget timeouts.",
  ],
  objectives: [
    "Decompose open-ended market questions into scoped sub-tasks via a stateful LangGraph StateGraph.",
    "Combine hybrid Qdrant vector + BM25 RRF retrieval with DistilBERT aspect sentiment, RapidFuzz/embedding entity matching, and an evidence-backed NetworkX Knowledge Graph.",
    "Verify every finding against SHA-256 archived source records and surface data conflicts or evidence gaps before recommending actions.",
    "Benchmark 6 AI architectures and engineer lazy model lifecycle management for reliable low-memory execution.",
  ],
  architectureNodes: [
    {
      id: "supervisor",
      step: "01",
      title: "Supervisor & Task Planner",
      subtitle: "plan_tasks • Hybrid LLM + Fallback",
      accent: "#60a5fa",
      details: [
        "Routes through provider priority: Gemini (gemini-2.5-flash) -> OpenAI-compatible -> Ollama -> lazy offline Qwen2.5-0.5B-Instruct CPU fallback, with deterministic planning fallback when offline.",
        "Decomposes workspace objectives into typed specialist tasks with role-scoped tool permissions.",
        "Guards runtime using monotonic time budgets, tool-call caps, and SQLite checkpointing.",
      ],
    },
    {
      id: "discovery",
      step: "02",
      title: "Market Discovery & Acquisition",
      subtitle: "10 Connectors + Dynamic Search",
      accent: "#22d3ee",
      details: [
        "Inspects existing SQLite catalog coverage and triggers SSRF-validated dynamic ingestion (HN Algolia, GitHub API, optional GDELT) when enabled.",
        "Assigns SHA-256 content hashes and preserves explicit historical=True flags so undated catalog snapshots are never framed as live prices.",
        "Incrementally upserts new documents into persistent Qdrant collections (skipping already-indexed vector IDs).",
      ],
    },
    {
      id: "rag_ml",
      step: "03",
      title: "Hybrid RAG + Specialist ML",
      subtitle: "Qdrant + BM25 RRF • DistilBERT • Entity F1",
      accent: "#a855f7",
      details: [
        "Fuses sparse BM25 ranking with Qdrant cosine similarity (all-MiniLM-L6-v2) using Reciprocal Rank Fusion (RRF), query decomposition, temporal/geography filters, and dense reranking.",
        "Executes role-specific ML tools across 6 specialist tracks: DistilBERT & clause aspect sentiment, RapidFuzz+embedding entity resolution, KMeans complaint clustering, TF-IDF topics, IQR/MAD price anomalies, and Pearson/Spearman correlations.",
        "Under lightweight profile, runs mutual_exclusion across heavy local models to keep container peak RAM under 1 GiB.",
      ],
    },
    {
      id: "verification",
      step: "04",
      title: "Evidence Verification & Conflict Gate",
      subtitle: "SHA-256 Proof + route_after_verify",
      accent: "#10b981",
      details: [
        "Audits every candidate finding: verifies exact quote substring presence, valid HTTP(S) source URL, and SHA-256 archive integrity.",
        "Flags SKU+currency+date+geography price discrepancies and mixed brand sentiment conflicts instead of smoothing them over.",
        "Triggers conditional route_after_verify -> deep_research loop whenever planned dimensions fall short of evidence thresholds.",
      ],
    },
    {
      id: "deep_research",
      step: "05",
      title: "Conditional Deep-Research Loop",
      subtitle: "Query Reformulation & Re-Verification",
      accent: "#f59e0b",
      details: [
        "Targets only the specific roles flagged with insufficient verified evidence in round 1.",
        "Generates follow-up search queries via LLM (or deterministic fallback templates) and optionally fetches fresh external records.",
        "Loops back into specialists -> evidence_verification within strict recursion and time limits before final synthesis.",
      ],
    },
    {
      id: "strategy_bi",
      step: "06",
      title: "Strategy Synthesis & 16-View BI",
      subtitle: "SSE Streaming • NetworkX KG • Reports",
      accent: "#38bdf8",
      details: [
        "Combines aspect pain points, NetworkX Knowledge Graph gaps, and price band statistics into prioritized recommendations referencing verified evidence_ids.",
        "Streams live agent traces to the 16-view vanilla HTML/JS dashboard over Server-Sent Events (/api/v2/investigations/{id}/stream).",
        "Persists Markdown strategy reports, alerts, runtime telemetry, and reproducible AI Evaluation Centre benchmarks in SQLite.",
      ],
    },
  ] as MarketMindArchNode[],
  sonicPulseFlow: [
    {
      stage: "1. Workspace Objective",
      detail: "Illustrative scenario: SonicPulse Audio evaluates entering India's < ₹2,000 wireless earbuds market against boAt, Noise, OnePlus, Samsung, Sony, and Apple.",
      output: "Supervisor decomposes goal into competitor, product, pricing, sentiment, trend, and gap tasks.",
    },
    {
      stage: "2. Corpus & RAG Retrieval",
      detail: "Queries 694 indexed catalog/review/news records across Qdrant + BM25 RRF while enforcing historical flags on undated Amazon IN snapshots.",
      output: "Retrieves feature specs (ANC, multipoint, USB-C) and customer complaints with URL + SHA-256 provenance.",
    },
    {
      stage: "3. ML & Knowledge Graph",
      detail: "DistilBERT scores clause-level aspect sentiment; NetworkX links recurring mic/battery pain points to underserved budget segments.",
      output: "Maps competitor feature coverage gaps without claiming undated catalog prices represent current storefront MRP.",
    },
    {
      stage: "4. Verification & Strategy",
      detail: "Evidence Verification audits exact quotes and flags any conflicting sentiment/price records before Strategy Synthesis drafts recommendations.",
      output: "Produces traceable executive brief, cited evidence IDs, and downloadable Markdown report.",
    },
  ],
  rbacAgentRoles: [
    {
      role: "supervisor",
      phase: "Planning",
      allowedTools: ["plan_tasks", "route_agents"],
      purpose: "Decomposes business objective into scoped investigation roles and enforces execution policy.",
    },
    {
      role: "market_discovery",
      phase: "Discovery",
      allowedTools: ["discover_sources", "inspect_connector_status", "kg_neighbors", "rag_search"],
      purpose: "Audits existing catalog coverage, source provenance health, and neighborhood entities.",
    },
    {
      role: "data_acquisition",
      phase: "Discovery",
      allowedTools: ["ingest_connector", "ingest_safe_url", "index_records", "update_knowledge_graph"],
      purpose: "Fetches approved dynamic connectors and SSRF-checked URLs, then updates Qdrant and NetworkX KG.",
    },
    {
      role: "competitor_intelligence",
      phase: "Specialist",
      allowedTools: ["rag_search", "kg_neighbors", "kg_subgraph", "discover_sources"],
      purpose: "Compares rival brands across product specs, announcements, and graph relationships.",
    },
    {
      role: "product_intelligence",
      phase: "Specialist",
      allowedTools: ["rag_search", "entity_resolution", "kg_neighbors", "kg_subgraph"],
      purpose: "Clusters overlapping product SKUs with RapidFuzz + SentenceTransformer similarity.",
    },
    {
      role: "pricing_intelligence",
      phase: "Specialist",
      allowedTools: ["rag_search", "price_anomaly_detection", "statistical_correlation"],
      purpose: "Computes currency/geography-separated price bands, IQR/MAD outliers, and correlations.",
    },
    {
      role: "customer_sentiment",
      phase: "Specialist",
      allowedTools: ["rag_search", "sentiment_classify", "aspect_sentiment", "complaint_clustering"],
      purpose: "Runs DistilBERT polarity + aspect clause extraction and KMeans complaint grouping.",
    },
    {
      role: "trend_discovery",
      phase: "Specialist",
      allowedTools: ["rag_search", "temporal_trends", "topic_discovery", "statistical_correlation"],
      purpose: "Analyzes dated observation velocity and extracts TF-IDF themes across news and discussions.",
    },
    {
      role: "market_gap",
      phase: "Specialist",
      allowedTools: ["rag_search", "kg_find_gaps", "kg_subgraph", "complaint_clustering"],
      purpose: "Finds unmet feature demand where customer complaints intersect weak competitor coverage.",
    },
    {
      role: "evidence_verification",
      phase: "Verification & Follow-up",
      allowedTools: ["verify_archive_record", "verify_numeric_claim", "detect_conflicts", "rag_search"],
      purpose: "Audits verbatim quotes, URLs, SHA-256 digests, and flags price or sentiment contradictions.",
    },
    {
      role: "deep_research",
      phase: "Verification & Follow-up",
      allowedTools: ["rag_search", "query_decompose", "ingest_connector", "ingest_safe_url", "discover_sources"],
      purpose: "Executes conditional follow-up retrieval and query reformulation when verification spots gaps.",
    },
    {
      role: "strategy",
      phase: "Strategy",
      allowedTools: ["synthesize_strategy", "kg_find_gaps", "verify_archive_record"],
      purpose: "Generates evidence-cited recommendations, opportunity briefs, and Markdown strategy reports.",
    },
  ] as MarketMindAgentRole[],
  mlBenchmarks: [
    {
      component: "Sentiment Classification (UCI Amazon Holdout • 790 / 197)",
      metric: "DistilBERT Macro F1",
      value: "0.9492 (94.92%)",
      detail: "Acc: 0.9492 • 36.26 ms median (vs Majority 0.3345 F1, Multinomial NB 0.8057 F1)",
      accent: "#34d399",
    },
    {
      component: "Semantic Retrieval (85 Amazon IN ASINs • 40 Queries)",
      metric: "Recall@10 / MRR@10",
      value: "0.50 / 0.40625",
      detail: "Recall@1: 0.35 • 82.12 ms median (known-item retrieval over historical review bundles)",
      accent: "#38bdf8",
    },
    {
      component: "Hybrid Entity Resolution (12 Benchmark Pairs)",
      metric: "Entity Resolution F1",
      value: "0.60",
      detail: "Precision: 0.75 • Recall: 0.50 • Accuracy: 0.6667 • 16.33 ms median",
      accent: "#a855f7",
    },
  ],
  architectureBenchmarks: [
    {
      architecture: "single_llm",
      label: "Single LLM",
      modeOrModel: "Qwen2.5-0.5B-Instruct (CPU)",
      taskCompletion: "1.0",
      citationAccuracy: 0.0,
      evidenceCoverage: 0.0,
      unsupportedClaims: 1,
      toolSuccess: "—",
      latencySec: 27.7,
      tokens: 159,
      cost: "$0.00",
    },
    {
      architecture: "single_llm_rag",
      label: "Single LLM + RAG",
      modeOrModel: "Qwen2.5-0.5B-Instruct (CPU)",
      taskCompletion: "1.0",
      citationAccuracy: 0.0,
      evidenceCoverage: 0.0,
      unsupportedClaims: 0,
      toolSuccess: "1.0",
      latencySec: 30.55,
      tokens: 632,
      cost: "$0.00",
    },
    {
      architecture: "fixed_multi_agent",
      label: "Fixed Multi-Agent",
      modeOrModel: "Deterministic Workflow",
      taskCompletion: "1.0",
      citationAccuracy: 1.0,
      evidenceCoverage: 1.0,
      unsupportedClaims: 0,
      toolSuccess: "1.0",
      latencySec: 9.33,
      tokens: 0,
      cost: "$0.00",
    },
    {
      architecture: "dynamic_multi_agent",
      label: "Dynamic Multi-Agent",
      modeOrModel: "Qwen2.5-0.5B-Instruct (CPU)",
      taskCompletion: "1.0",
      citationAccuracy: 1.0,
      evidenceCoverage: 1.0,
      unsupportedClaims: 0,
      toolSuccess: "1.0",
      latencySec: 63.6,
      tokens: 1446,
      cost: "$0.00",
    },
    {
      architecture: "dynamic_multi_agent_verification",
      label: "Dynamic Multi-Agent + Verification",
      modeOrModel: "Qwen2.5-0.5B-Instruct (CPU)",
      taskCompletion: "1.0",
      citationAccuracy: 1.0,
      evidenceCoverage: 1.0,
      unsupportedClaims: 0,
      toolSuccess: "1.0",
      latencySec: 66.22,
      tokens: 1446,
      cost: "$0.00",
    },
    {
      architecture: "dynamic_multi_agent_iterative",
      label: "Dynamic Multi-Agent + Iterative Loop",
      modeOrModel: "Qwen2.5-0.5B-Instruct (CPU)",
      taskCompletion: "1.0",
      citationAccuracy: 1.0,
      evidenceCoverage: 1.0,
      unsupportedClaims: 0,
      toolSuccess: "1.0",
      latencySec: 71.74,
      tokens: 1446,
      cost: "$0.00",
    },
  ] as MarketMindArchBenchmark[],
  hardwareBenchmarks: [
    {
      metric: "Peak Live Container RAM",
      before: "2,302.8 MiB (61.16%)",
      after: "935.6 MiB (24.85%)",
      delta: "~59% Lower Peak",
      note: "Mutual exclusion evicts inactive models; drops to 677.6 MiB after auto-unload",
    },
    {
      metric: "plan_tasks Local CPU Latency",
      before: "186.15 – 189.52 s (Timeout)",
      after: "61.22 s",
      delta: "~3x Faster",
      note: "Eliminates float32 cast & WSL2 swap thrashing (2 threads, low_cpu_mem_usage)",
    },
    {
      metric: "End-to-End Investigation Time",
      before: "budget_stopped (Incomplete)",
      after: "105.01 s (100% Complete)",
      delta: "2/2 Verified Runs",
      note: "3 planned tasks, 18 verified findings, 0 rejected, 3 recommendations",
    },
    {
      metric: "Full Sync + Qdrant + KG Build",
      before: "Uncached Re-indexing",
      after: "72.0 s (694 Vec / 1,001 Edges)",
      delta: "Incremental Upserts",
      note: "19.70 ms median embedding lookup with SQLite cache + skipped_existing check",
    },
    {
      metric: "Startup & Idle Container Memory",
      before: "Warm Model Preload",
      after: "6.68 s / 177.6–180.4 MiB",
      delta: "<5% of 3.677 GiB Cap",
      note: "Zero ML/LLM weights loaded on boot (loaded_models: {})",
    },
  ] as MarketMindHardwareRow[],
  connectors: [
    { id: "autoeq", source: "AutoEq Headphones Index", records: "229 models", status: "OK", scopeNote: "SHA-256 archived; indexed product model names only" },
    { id: "amazon-india", source: "Amazon India Audio Snapshot", records: "170 records (85 SKUs + 85 review bundles)", status: "OK", scopeNote: "Explicit historical=True snapshot (not live pricing)" },
    { id: "uci-audio", source: "UCI Sentiment Audio Excerpts", records: "74 review excerpts", status: "OK", scopeNote: "Historical CC BY 4.0 English sentiment corpus" },
    { id: "samsung-news", source: "Samsung Global Galaxy Buds Feed", records: "18 announcements", status: "OK", scopeNote: "Dated press feed archived with SHA-256" },
    { id: "apple-news", source: "Apple Newsroom RSS", records: "20 news items", status: "OK", scopeNote: "Dated RSS announcements" },
    { id: "soundguys-news", source: "SoundGuys Audio Feed", records: "10 articles", status: "OK", scopeNote: "Dated independent audio editorial items" },
    { id: "hn-earbuds", source: "Hacker News Algolia Stories", records: "56 dated threads", status: "OK", scopeNote: "Supports dynamic query expansion" },
    { id: "hn-comments", source: "Hacker News Algolia Comments", records: "57 dated comments", status: "OK", scopeNote: "Direct user feedback & discussion threads" },
    { id: "github-audio", source: "GitHub Audio Repositories API", records: "30 public repos", status: "OK", scopeNote: "Open-source audio & DSP ecosystem tracking" },
    { id: "gdelt-audio", source: "GDELT Doc API (Optional)", records: "0 synced", status: "Degraded", scopeNote: "Upstream HTTP 400 / timeouts surfaced honestly in UI" },
    { id: "oil-demo", source: "/oil Brent & WTI Series", records: "18,708 daily obs (9,147 + 9,561)", status: "Isolated Demo", scopeNote: "Separate commodity benchmark dashboard, isolated from earbuds data" },
  ] as MarketMindConnector[],
  dashboardViews: [
    "Executive Overview",
    "Business Workspace",
    "Data Source Management",
    "Competitor Intelligence",
    "Product Intelligence",
    "Customer Intelligence",
    "Market Trends",
    "Market Opportunity Explorer",
    "Autonomous Deep Research",
    "Agent Operations Centre",
    "Market Knowledge Graph",
    "Decision Intelligence Lab",
    "Reports",
    "Monitoring and Alerts",
    "AI Evaluation Centre",
    "Settings",
  ],
  techStack: [
    {
      group: "Agentic AI & Hybrid LLM Routing",
      items: ["LangGraph StateGraph", "Gemini 2.5 Flash Priority", "OpenAI-Compatible & Ollama", "Qwen2.5-0.5B-Instruct CPU Fallback", "Conditional Replanning Loop", "12 RBAC Tool Allowlists"],
    },
    {
      group: "RAG, Vector DB & Knowledge Graph",
      items: ["Qdrant Persistent Vector Store", "Sentence Transformers (MiniLM-L6-v2)", "BM25 + RRF Hybrid Fusion", "Query Decomposition & Reranking", "NetworkX Graph Engine", "SQLite 3 Caches & Checkpoints"],
    },
    {
      group: "Applied ML & Statistical Analytics",
      items: ["PyTorch", "DistilBERT SST-2", "Scikit-learn (NB / KMeans / TF-IDF)", "RapidFuzz Entity Matching", "IQR / MAD Anomaly Detection", "Pearson & Spearman Correlations"],
    },
    {
      group: "Backend, Frontend, Security & DevOps",
      items: ["FastAPI & Uvicorn", "Server-Sent Events (SSE)", "Vanilla HTML5 / CSS3 / JS SPA", "Interactive SVG Graph & Charts", "PBKDF2 + itsdangerous Cookies", "SSRF Guard + Encrypted Vault", "Docker & Docker Compose (Py 3.13)", "Playwright + Pytest + Unittest"],
    },
  ],
  verifiedTestsAndLimits: {
    tests: [
      "19 / 19 baseline unit tests passed (test_marketmind.py, test_market_graph.py, test_market_ml.py, sources/electronics/test_catalog.py).",
      "7 / 7 V2 platform integration tests passed via pytest (auth isolation, ML caches, hybrid RAG & KG, LangGraph verification, monitoring rules, runtime mutual exclusion, persistence).",
      "Dockerized Playwright E2E acceptance + restart persistence test (test_docker_e2e.py) passed end-to-end against http://127.0.0.1:8765 (fixed SVG label pointer-event interception on Knowledge Graph).",
    ],
    limitations: [
      "Local host benchmark runs measured offline Qwen2.5-0.5B-Instruct CPU fallback because no paid cloud keys or Ollama daemon were active; cloud Gemini latency remains unmeasured here.",
      "Amazon IN & UCI catalogs are historical snapshots (historical=True), so they highlight recurring complaints and features rather than real-time live retail pricing.",
      "No Neo4j, React, or live Amazon/Flipkart/Blinkit/Swiggy scrapers inside the MarketMind app itself—kept strictly faithful to the vanilla JS + NetworkX + audited connector codebase.",
    ],
  },
};
