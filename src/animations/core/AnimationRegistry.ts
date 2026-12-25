import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { SceneRuntimeProps } from "./types";

export type AnimationId =
  | "inspectiq"
  | "marketmind"
  | "landslide"
  | "medical-anomaly"
  | "signature-forgery"
  | "splicing-forensics"
  | "impact-lab"
  | "vaultofcodes"
  | "cybergyan"
  | "iiit-research"
  | "campus-connect"
  | "trip-show"
  | "holotrade"
  | "ddr5-controller"
  | "typing-oop"
  | "ai-5g-dqn"
  | "airbnb-clone"
  | "vehicle-rental"
  | "computer-vision-repo"
  | "few-shot";

export interface AnimationDefinition {
  id: AnimationId;
  durationSec: number;
  summary: string;
  stages: string[];
  Component: ComponentType<SceneRuntimeProps>;
}

const InspectIQScene = dynamic(() => import("../projects/InspectIQScene").then((m) => m.InspectIQScene), { ssr: false });
const MarketMindScene = dynamic(() => import("../projects/MarketMindScene").then((m) => m.MarketMindScene), { ssr: false });
const LandslideScene = dynamic(() => import("../projects/LandslideScene").then((m) => m.LandslideScene), { ssr: false });
const MedicalAnomalyScene = dynamic(() => import("../projects/MedicalAnomalyScene").then((m) => m.MedicalAnomalyScene), { ssr: false });
const SignatureVerificationScene = dynamic(() => import("../projects/SignatureVerificationScene").then((m) => m.SignatureVerificationScene), { ssr: false });
const ImageForensicsScene = dynamic(() => import("../projects/ImageForensicsScene").then((m) => m.ImageForensicsScene), { ssr: false });
const CampusConnectScene = dynamic(() => import("../projects/CampusConnectScene").then((m) => m.CampusConnectScene), { ssr: false });
const TravelBookingScene = dynamic(() => import("../projects/TravelBookingScene").then((m) => m.TravelBookingScene), { ssr: false });
const HoloTradeScene = dynamic(() => import("../projects/HoloTradeScene").then((m) => m.HoloTradeScene), { ssr: false });
const DDR5ControllerScene = dynamic(() => import("../projects/DDR5ControllerScene").then((m) => m.DDR5ControllerScene), { ssr: false });
const TypingGameScene = dynamic(() => import("../projects/TypingGameScene").then((m) => m.TypingGameScene), { ssr: false });
const DuelingDQNScene = dynamic(() => import("../projects/DuelingDQNScene").then((m) => m.DuelingDQNScene), { ssr: false });

const ImpactLabScene = dynamic(() => import("../experience/ImpactLabScene").then((m) => m.ImpactLabScene), { ssr: false });
const VaultofCodesScene = dynamic(() => import("../experience/VaultofCodesScene").then((m) => m.VaultofCodesScene), { ssr: false });
const CyberGyanScene = dynamic(() => import("../experience/CyberGyanScene").then((m) => m.CyberGyanScene), { ssr: false });
const IIITResearchScene = dynamic(() => import("../experience/IIITResearchScene").then((m) => m.IIITResearchScene), { ssr: false });

const AirbnbScene = dynamic(() => import("../projects/StandaloneRepoScenes").then((m) => m.AirbnbScene), { ssr: false });
const VehicleRentalScene = dynamic(() => import("../projects/StandaloneRepoScenes").then((m) => m.VehicleRentalScene), { ssr: false });
const ComputerVisionRepoScene = dynamic(() => import("../projects/StandaloneRepoScenes").then((m) => m.ComputerVisionRepoScene), { ssr: false });
const FewShotResearchScene = dynamic(() => import("../projects/StandaloneRepoScenes").then((m) => m.FewShotResearchScene), { ssr: false });

export const ANIMATION_REGISTRY: Record<AnimationId, AnimationDefinition> = {
  inspectiq: {
    id: "inspectiq",
    durationSec: 22,
    summary: "Multi-view industrial visual inspection pipeline: 5 camera views pass quality assessment before dual YOLO11s detection and WideResNet50-2 patch anomaly matching feed calibrated logistic fusion and a 13-tool stateful LangGraph investigation workflow.",
    stages: [
      "Multi-View Rig",
      "Quality Check",
      "Dual CV Branches",
      "Logistic Fusion",
      "LangGraph Loop",
      "Decision Policy",
      "Report & CPU Parity",
    ],
    Component: InspectIQScene,
  },
  marketmind: {
    id: "marketmind",
    durationSec: 22,
    summary: "MarketMind AI multi-agent intelligence workflow: Supervisor plans scoped roles across 10 sources, Qdrant + BM25 RRF RAG retrieves evidence for DistilBERT & Entity ML, SHA-256 verification gates conditional follow-up loops, and NetworkX KG feeds live SSE dashboards.",
    stages: [
      "Supervisor Plan",
      "10-Source Sync",
      "Qdrant + BM25 RAG",
      "ML & Specialists",
      "SHA-256 Audit & Loop",
      "NetworkX Knowledge Graph",
      "SSE BI & Benchmarks",
    ],
    Component: MarketMindScene,
  },
  landslide: {
    id: "landslide",
    durationSec: 21,
    summary: "Satellite-to-Earth landslide intelligence: orbiting SAR satellite acquires 6/12/18-day InSAR baselines over 3D terrain, SegFormer-B2 segments landslide deformation, and LLM reporting exports structured diagnostics.",
    stages: [
      "Earth & Satellite Intro",
      "Satellite Observation",
      "Multi-Temporal InSAR",
      "Terrain Analysis",
      "AI Segmentation",
      "Area Estimation",
      "Geological Reporting",
    ],
    Component: LandslideScene,
  },
  "medical-anomaly": {
    id: "medical-anomaly",
    durationSec: 18,
    summary: "3D endoscopic camera captures GI lumen frames, ResNet50 Layers 2–4 encode multi-level features into a bottleneck, and a ConvTranspose decoder computes MSE+SSIM reconstruction anomaly maps (94.6% Acc, 93.16% F1, 0.9888 ROC-AUC).",
    stages: [
      "GI Endoscopy Capture",
      "ResNet50 Encoder",
      "Latent Bottleneck",
      "ConvTranspose Decoder",
      "Anomaly Localization",
      "Final Evaluation",
    ],
    Component: MedicalAnomalyScene,
  },
  "signature-forgery": {
    id: "signature-forgery",
    durationSec: 18,
    summary: "3D pen writes an illustrative signature compared against a second sample; EfficientNet-B0 + HOG/LBP/PCA features feed shared-weight Siamese branches to evaluate Euclidean distance in 3D space (81.5% Acc, 0.908 ROC-AUC).",
    stages: [
      "Signature Creation",
      "Dual Comparison",
      "Feature Extraction",
      "Siamese Network",
      "Distance Space",
      "Verification Result",
    ],
    Component: SignatureVerificationScene,
  },
  "splicing-forensics": {
    id: "splicing-forensics",
    durationSec: 16,
    summary: "Forensic splicing analysis on CASIA 2.0 (7,000 images): preprocessing patches are inspected across ResNet50, InceptionV3, and DenseNet201 (99.42% Accuracy, 0.99 ROC-AUC).",
    stages: [
      "Image Acquisition",
      "Preprocessing Patches",
      "Forensic Analysis",
      "CNN Benchmarking",
      "Detection Result",
    ],
    Component: ImageForensicsScene,
  },
  "impact-lab": {
    id: "impact-lab",
    durationSec: 18,
    summary: "IMPACT Lab IIT Patna research workflow: workstation setup, multi-temporal InSAR acquisition, 4-model benchmarking, SegFormer-B2 multi-scale fusion, adaptive training, and Best Intern recognition.",
    stages: [
      "Lab Workstation",
      "InSAR Acquisition",
      "4-Model Benchmark",
      "Adaptive Fusion",
      "Best Intern Output",
    ],
    Component: ImpactLabScene,
  },
  vaultofcodes: {
    id: "vaultofcodes",
    durationSec: 16,
    summary: "VaultofCodes AI Assistant: user queries trigger context retrieval and LangChain orchestration, driving an AI agent reasoning loop across 100+ interactions (80% satisfaction).",
    stages: [
      "User Input",
      "Context Retrieval",
      "LangChain Router",
      "Agent Reasoning",
      "Response Generation",
    ],
    Component: VaultofCodesScene,
  },
  cybergyan: {
    id: "cybergyan",
    durationSec: 16,
    summary: "CyberGyan CDAC Noida Hardware Security: Verilog HDL circuits synthesized on a 3D IC/PCB are probed across 30+ attack scenarios, detecting 20+ malicious patterns (+15% security).",
    stages: [
      "Digital Circuit & IC",
      "Verilog Synthesis",
      "Attack Scenarios",
      "Pattern Scanner",
      "Verified Hardware",
    ],
    Component: CyberGyanScene,
  },
  "iiit-research": {
    id: "iiit-research",
    durationSec: 18,
    summary: "Conceptual image splicing forensics workflow: Original Image ingestion, OpenCV/TensorFlow Preprocessing, CNN Feature Extraction, comparative benchmarking of ResNet50, InceptionV3, and DenseNet201, Forgery Classification, and ICVGIP 2025 Research Output.",
    stages: [
      "Original Image",
      "Image Preprocessing",
      "CNN Feature Extraction",
      "Architecture Comparison",
      "Forgery Classification",
      "Research Output",
    ],
    Component: IIITResearchScene,
  },
  "campus-connect": {
    id: "campus-connect",
    durationSec: 18,
    summary: "Isometric digital campus unifying 9 student and 12 admin modules over a 12-table PostgreSQL schema protected by JWT RBAC, Row Level Security, and Realtime WebSocket sync.",
    stages: [
      "3D Campus Ecosystem",
      "Student & Admin Portals",
      "12-Table Postgres",
      "JWT & RLS Security",
      "Realtime Sync",
      "Unified Platform",
    ],
    Component: CampusConnectScene,
  },
  "trip-show": {
    id: "trip-show",
    durationSec: 20,
    summary: "3D city travel-booking ecosystem: destination exploration, search & recommendations, Express/MongoDB booking, Razorpay sandbox payment, QR e-ticket generation, and Maps/Weather/Email APIs.",
    stages: [
      "City Destinations",
      "Search & Filter",
      "Booking Request",
      "Razorpay Payment",
      "QR E-Ticket",
      "Maps/Weather/Email",
      "Confirmed Booking",
    ],
    Component: TravelBookingScene,
  },
  holotrade: {
    id: "holotrade",
    durationSec: 18,
    summary: "Real-time trading exchange floor with animated candlesticks, buy/sell order matching, WebSocket terminal sync, P/L analytics, and live leaderboards (1,200+ trades, 99.9% uptime).",
    stages: [
      "Exchange Floor",
      "Order Matching",
      "WebSocket Sync",
      "Portfolio & P/L",
      "Leaderboards",
      "Live Exchange",
    ],
    Component: HoloTradeScene,
  },
  "ddr5-controller": {
    id: "ddr5-controller",
    durationSec: 18,
    summary: "3D DDR5 DIMM memory architecture revealing internal DRAM banks, read/write/refresh command scheduling, bank transfers, and interactive timing waveforms (50+ scenarios).",
    stages: [
      "DDR5 DIMM Module",
      "Command Input",
      "Command Scheduling",
      "Bank Operations",
      "Timing Waveforms",
      "Active Controller",
    ],
    Component: DDR5ControllerScene,
  },
  "typing-oop": {
    id: "typing-oop",
    durationSec: 18,
    summary: "3D mechanical keyboard and live monitor demonstrating real-time WPM scoring, dual game modes, and the C++ abstract Game class with 3 polymorphic subclasses.",
    stages: [
      "Keyboard & Monitor",
      "Live Keystrokes",
      "Real-Time WPM",
      "Two Game Modes",
      "OOP Polymorphism",
      "Final Score",
    ],
    Component: TypingGameScene,
  },
  "ai-5g-dqn": {
    id: "ai-5g-dqn",
    durationSec: 15,
    summary: "Multi-Agent Deep RL for 5G Networks: independent DQN Base Station agents process 4D state vectors through Value & Advantage streams to optimize active/SM1 sleep power (-25.05% energy).",
    stages: [
      "5G HetNet Topology",
      "Value & Advantage Streams",
      "Power Mode Action",
      "25.05% Energy Saved",
    ],
    Component: DuelingDQNScene,
  },
  "airbnb-clone": {
    id: "airbnb-clone",
    durationSec: 14,
    summary: "React 19 + Vite listing interface featuring 3D-layered photo gallery tour, keyboard-accessible lightbox, calendar state management, and live Vercel deployment.",
    stages: ["Listing Gallery", "Photo Tour", "Lightbox & State", "Vercel Delivery"],
    Component: AirbnbScene,
  },
  "vehicle-rental": {
    id: "vehicle-rental",
    durationSec: 14,
    summary: "Java backend API modeling vehicles, clients, administrators, and rental contracts backed by MongoDB document collections.",
    stages: ["Vehicle Entities", "Java Domain API", "MongoDB Collections", "Contract Persistence"],
    Component: VehicleRentalScene,
  },
  "computer-vision-repo": {
    id: "computer-vision-repo",
    durationSec: 14,
    summary: "NumPy & Computer Vision fundamentals visualizing multi-channel RGB image matrices and spatial tensor transformations.",
    stages: ["RGB Channels", "NumPy Operations", "Tensor Transform", "Output Matrix"],
    Component: ComputerVisionRepoScene,
  },
  "few-shot": {
    id: "few-shot",
    durationSec: 15,
    summary: "Few-shot metric learning mapping support samples into 3D embedding clusters, forming prototype centroids, and classifying query embeddings by distance.",
    stages: ["Support Embeddings", "Prototype Centroids", "Query Matching", "Classification"],
    Component: FewShotResearchScene,
  },
};
