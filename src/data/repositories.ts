import type { AnimationId } from "@/animations/core/AnimationRegistry";

export interface RepositoryItem {
  id: string;
  name: string;
  domain: string;
  language: string;
  description: string;
  url: string;
  liveUrl?: string;
  image: string;
  animationId: AnimationId;
}

// Additional standalone GitHub repositories not already represented as primary Project cards
export const GITHUB_REPOSITORIES: RepositoryItem[] = [
  {
    id: "repo-landslide-insar",
    name: "landslide-detection-insar-fcn-resunet",
    domain: "Remote Sensing • Semantic Segmentation",
    language: "Jupyter Notebook",
    description: "Multi-temporal InSAR landslide semantic segmentation comparing FCN-ResNet50 and ResUNet models.",
    url: "https://github.com/rishi12145/landslide-detection-insar-fcn-resunet",
    image: "/images/projects/landslide-insar.svg",
    animationId: "landslide",
  },
  {
    id: "repo-computer-vision",
    name: "Computer-vision",
    domain: "Computer Vision Foundations",
    language: "Jupyter Notebook",
    description: "NumPy and computer vision experimentation notebooks covering array transforms and visual processing fundamentals.",
    url: "https://github.com/rishi12145/Computer-vision",
    image: "/images/projects/computer-vision-repo.svg",
    animationId: "computer-vision-repo",
  },
];
