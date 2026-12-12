import type { ExperienceItem, PublicationItem, ResearchArea } from "./types";

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "impact-lab-iit-patna",
    animationId: "impact-lab",
    image: "/images/projects/iitp-landslide-poster.jpg",
    organization: "IMPACT Lab, IIT Patna",
    role: "Computer Vision Research Intern",
    period: "May 2026 – Jul 2026",
    location: "Patna, Bihar",
    domain: "Remote Sensing & Computer Vision",
    award: "Best Intern Award",
    summary:
      "Engineered an end-to-end Multi-Temporal InSAR landslide detection pipeline and deployed an LLM-powered geological assessment system.",
    metrics: [
      { label: "Baselines", value: "6 / 12 / 18 d" },
      { label: "Models", value: "4 Benchmarked" },
      { label: "Recognition", value: "Best Intern" },
    ],
    bullets: [
      "Engineered a Multi-Temporal InSAR pipeline in PyTorch (Coherence, Cos/Sin Phase) with 6/12/18-day baselines, area estimation, and risk heatmaps.",
      "Benchmarked FCN-ResNet50, ResUNet, MTF-ResUNet, and SegFormer-B2 via Dice, IoU, Precision, Recall, and F1-score.",
      "Enhanced SegFormer-B2 (MiT) with multi-scale fusion (concat, 1x1 Conv, BatchNorm, GELU), Dropout2D, and upsampling.",
      "Combined BCE + Dice loss with an Agentic Adaptive Training Framework to auto-tune learning rate, loss weights, and decision thresholds.",
      "Shipped an LLM-powered AI Landslide Assessment System generating structured JSON and geological reports; won the Best Intern Award.",
    ],
    technologies: ["PyTorch", "SegFormer-B2", "FCN-ResNet50", "Multi-Temporal InSAR", "LLM Agents", "Python"],
  },
  {
    id: "vaultofcodes",
    animationId: "vaultofcodes",
    image: "/images/projects/vaultofcodes-poster.jpg",
    organization: "VaultofCodes",
    role: "AI Intern",
    period: "Aug 2025 – Sep 2025",
    location: "Remote",
    domain: "Generative AI & LLM Systems",
    summary:
      "Built context-aware LLM assistants and agentic workflows serving 50+ users across Q&A, summarization, and content generation.",
    metrics: [
      { label: "Active Reach", value: "50+ Users" },
      { label: "Volume", value: "100+ Chats" },
      { label: "Satisfaction", value: "80% Positive" },
    ],
    bullets: [
      "Created an LLM-based AI assistant for 50+ users, supporting question answering, summarization, and content generation.",
      "Delivered a chatbot using Python and Generative AI, handling 100+ interactions with 80% user satisfaction.",
      "Refined response relevance and consistency through AI engineering and context-aware workflows.",
      "Prototyped LLM-based applications with LangChain and AI agents.",
      "Structured modular context-retrieval and response pipelines in Python to sustain reliable multi-turn outputs.",
    ],
    technologies: ["Python", "Generative AI", "LangChain", "AI Agents", "AI Engineering", "RAG"],
  },
  {
    id: "cybergyan-cdac",
    animationId: "cybergyan",
    image: "/images/projects/cybergyan-poster.jpg",
    organization: "CyberGyan, CDAC Noida",
    role: "Hardware Security Intern",
    period: "Jun 2025 – Jul 2025",
    location: "Noida, Uttar Pradesh",
    domain: "Hardware Security & Static Analysis",
    summary:
      "Investigated hardware Trojan and vulnerability vectors in Verilog HDL designs using systematic static analysis.",
    metrics: [
      { label: "Coverage", value: "30+ Attacks" },
      { label: "Detections", value: "20+ Patterns" },
      { label: "Posture Gain", value: "+15% Security" },
    ],
    bullets: [
      "Investigated Verilog HDL circuits across 30+ attack scenarios to evaluate RTL-level security vulnerabilities.",
      "Detected 20+ malicious patterns via static analysis, improving circuit security posture by 15%.",
    ],
    technologies: ["Verilog HDL", "Static Analysis", "Hardware Security", "RTL Verification"],
  },
  {
    id: "iiit-vadodara-forensics",
    animationId: "iiit-research",
    image: "/images/projects/iiitv-forgery-research-v2.jpg",
    organization: "Indian Institute of Information Technology Vadodara",
    role: "Image Forgery Detection Research Intern",
    period: "May 2025 – July 2025",
    location: "Gandhinagar, India",
    domain: "Computer Vision | Deep Learning | Digital Image Forensics",
    summary:
      "Worked on research involving image splicing forgery detection using deep learning and transfer learning. Investigated and benchmarked multiple pretrained CNN architectures to identify manipulated image regions and evaluate their effectiveness for digital image forensics.",
    metrics: [
      { label: "Dataset", value: "CASIA 2.0" },
      { label: "Architectures", value: "3 CNNs" },
      { label: "Publication", value: "ICVGIP 2025" },
    ],
    bullets: [
      "Studied digital image manipulation and splicing forgery, examining visual inconsistencies and image-level forensic characteristics.",
      "Benchmarked ResNet50, DenseNet201, and InceptionV3 via transfer learning on CASIA 2.0.",
      "Built a Python, TensorFlow, and OpenCV preprocessing, training, and validation workflow.",
      "Contributed to research resulting in an ICVGIP 2025 paper.",
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "OpenCV",
      "ResNet50",
      "DenseNet201",
      "InceptionV3",
      "CASIA 2.0",
      "Deep Learning",
      "Transfer Learning",
      "Image Forensics",
    ],
    researchDetails: {
      researchFocus: "Image Splicing Forgery Detection",
      overviewSecondary: "Contributed to research resulting in an ICVGIP 2025 paper.",
      objectives: [
        "Investigate digital image splicing manipulations and distinguish authentic images from tampered composites.",
        "Analyze visual inconsistencies and image-level forensic characteristics across authentic and spliced samples.",
        "Establish a consistent transfer-learning evaluation benchmark across pretrained CNN architectures.",
      ],
      methodology: [
        "Image Forgery Detection: Studied splicing artifacts, boundary transitions, and image-level forensic cues separating genuine and manipulated imagery.",
        "Transfer-Learning Pipeline: Replaced top classification heads of pretrained ImageNet backbones and fine-tuned representations for binary forensic discrimination.",
        "Training & Validation Workflow: Structured iterative training, validation tracking, and standardized evaluation across all benchmarked CNN architectures.",
      ],
      architectures: [
        {
          name: "ResNet50",
          role: "Residual Transfer-Learning Baseline",
          note: "Evaluated deep residual skip-connection representations for capturing hierarchical tampering patterns in comparative splicing classification.",
        },
        {
          name: "DenseNet201",
          role: "Dense Feature-Reuse Architecture",
          note: "Benchmarked dense cross-layer feature concatenation to preserve subtle multi-level forensic signals; achieved 99.42% accuracy in CASIA 2.0 experimental evaluation.",
        },
        {
          name: "InceptionV3",
          role: "Multi-Scale Factorized CNN",
          note: "Investigated parallel multi-scale convolutional filters for detecting heterogeneous spatial artifacts during comparative benchmarking.",
        },
      ],
      datasetAndPreprocessing: [
        "CASIA 2.0 Dataset: Prepared authentic and spliced image samples for controlled digital forensics evaluation.",
        "Image Preprocessing: Applied OpenCV and TensorFlow input resizing, pixel normalization, and standardized tensor formatting.",
        "Dataset Preparation & Split Discipline: Organized reproducible training, validation, and evaluation partitions prior to comparative CNN runs.",
      ],
      evaluation: [
        "Conducted systematic comparative classification evaluation across ResNet50, DenseNet201, and InceptionV3 under matched CASIA 2.0 experimental conditions.",
        "Measured classification performance and overall model effectiveness for image splicing forgery detection, with DenseNet201 reaching 99.42% accuracy in verified CASIA 2.0 experiments.",
      ],
      techCategories: [
        { group: "Core Stack & Vision", items: ["Python", "TensorFlow", "OpenCV"] },
        { group: "CNN Backbones", items: ["ResNet50", "DenseNet201", "InceptionV3"] },
        { group: "Dataset & Methodology", items: ["CASIA 2.0", "Deep Learning", "Transfer Learning", "Image Forensics"] },
      ],
      publication: {
        heading: "ICVGIP 2025 — Research Publication",
        venue: "ICVGIP 2025 (IIT Mandi)",
        context:
          "Contributed to the ICVGIP 2025 research paper investigating deep-learning and transfer-learning methods for image splicing / forgery detection.",
        verifiedResult:
          "Verified experimental highlight: 99.42% classification accuracy using DenseNet201 evaluated on CASIA 2.0.",
        metadataFields: [
          { label: "Paper Title", value: "Pending final proceedings verification (editable)" },
          { label: "Author Order", value: "Pending final verification (editable)" },
          { label: "DOI / Link", value: "Pending publication assignment" },
        ],
      },
    },
  },
];

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    id: "remote-sensing",
    animationId: "landslide",
    image: "/images/projects/geohazard-landslide.jpg",
    title: "Remote Sensing & Satellite InSAR",
    subtitle: "Multi-Temporal Interferometric SAR Segmentation",
    description:
      "Processing multi-baseline (6/12/18-day) InSAR coherence and Cos/Sin phase features for automated landslide segmentation, area estimation, and LLM-driven geological reporting.",
    methods: ["SegFormer-B2 (MiT)", "Multi-Scale Feature Fusion", "BCE + Dice Hybrid Loss", "Agentic Adaptive Training"],
    accent: "#60A5FA",
  },
  {
    id: "computer-vision",
    animationId: "medical-anomaly",
    image: "/images/projects/medical-anomaly-poster.jpg",
    title: "Computer Vision & Medical Imaging",
    subtitle: "Unsupervised Anomaly Detection",
    description:
      "Building reconstruction-based anomaly localization pipelines on gastrointestinal endoscopy data (HyperKvasir) using multi-level pretrained encoders and perceptual structural losses.",
    methods: ["ResNet50 Multi-Layer Encoder", "ConvTranspose Decoder", "MSE + SSIM Loss", "ROC-Based Heatmaps"],
    accent: "#8B5CF6",
  },
  {
    id: "metric-learning",
    animationId: "few-shot",
    image: "/images/projects/signature-forgery-poster.jpg",
    title: "Few-Shot & Metric Learning",
    subtitle: "Siamese Networks & Hybrid Forensics",
    description:
      "Combining deep visual representations (EfficientNet-B0) with classical descriptors (HOG, LBP, PCA) under shared-weight Siamese Triplet Loss and prototype Euclidean verification.",
    methods: ["Siamese Network", "Triplet Loss", "Prototype Euclidean Distance", "Hybrid HOG + LBP + PCA"],
    accent: "#38BDF8",
  },
  {
    id: "image-forensics",
    animationId: "splicing-forensics",
    image: "/images/projects/splicing-forgery-poster.jpg",
    title: "Image Forensics & Preprocessing",
    subtitle: "Splicing & Tampering Detection",
    description:
      "Evaluating deep CNN backbones (DenseNet201, ResNet50, InceptionV3) and domain preprocessing pipelines for detecting subtle digital image splicing manipulations.",
    methods: ["Transfer Learning", "CASIA 2.0 Benchmark", "Preprocessing Pipelines", "ROC-AUC Evaluation"],
    accent: "#A78BFA",
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: "icvgip-2025",
    animationId: "splicing-forensics",
    image: "/images/projects/splicing-forgery-poster.jpg",
    title: "Benchmarking Deep Learning Approaches for Splicing Forgery Detection",
    authors: "Gopal, R. et al.",
    venue: "ICVGIP 2025 (Indian Conference on Computer Vision, Graphics and Image Processing)",
    location: "IIT Mandi, India",
    date: "Dec 2025",
    metrics: "99.42% Accuracy • 0.99 ROC-AUC (DenseNet201 on CASIA 2.0)",
    summary:
      "Co-authored and presented an empirical benchmark comparing ResNet50, InceptionV3, and DenseNet201 with preprocessing pipelines on 7,000 CASIA 2.0 images for splicing forgery classification.",
    githubUrl: "https://github.com/rishi12145/Benchmarking-DeepLearning-Splicing-Forgery-Detection",
  },
];
