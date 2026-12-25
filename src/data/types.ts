import type { AnimationId } from "@/animations/core/AnimationRegistry";

export interface PrimaryResume {
  label: string;
  fileName: string;
  viewUrl: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  platform: "github" | "linkedin" | "email" | "phone";
}

export interface ProfileData {
  name: string;
  roleTag: string;
  headline: string;
  introduction: string;
  aboutLead: string;
  aboutParagraphs: string[];
  location: string;
  email: string;
  phone: string;
  socials: SocialLink[];
  resume: PrimaryResume;
  heroStats: { label: string; value: string; detail: string }[];
}

export interface ExperienceArchitectureItem {
  name: string;
  role: string;
  note: string;
}

export interface ExperienceResearchDetails {
  researchFocus: string;
  overviewSecondary: string;
  objectives: string[];
  methodology: string[];
  architectures: ExperienceArchitectureItem[];
  datasetAndPreprocessing: string[];
  evaluation: string[];
  techCategories: { group: string; items: string[] }[];
  publication: {
    heading: string;
    venue: string;
    context: string;
    verifiedResult: string;
    metadataFields: { label: string; value: string }[];
  };
}

export interface ExperienceItem {
  id: string;
  animationId: AnimationId;
  image: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  domain: string;
  award?: string;
  summary: string;
  metrics?: { label: string; value: string }[];
  bullets: string[];
  technologies: string[];
  researchDetails?: ExperienceResearchDetails;
}

export interface ResearchArea {
  id: string;
  animationId: AnimationId;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  methods: string[];
  accent: string;
}

export interface PublicationItem {
  id: string;
  animationId: AnimationId;
  image: string;
  title: string;
  authors: string;
  venue: string;
  location: string;
  date: string;
  metrics: string;
  summary: string;
  githubUrl: string;
}

export type ProjectCategory = "ai-cv" | "remote-sensing" | "full-stack" | "systems";

export interface ProjectItem {
  id: string;
  animationId: AnimationId;
  title: string;
  subtitle: string;
  period: string;
  category: ProjectCategory;
  categoryLabel: string;
  featured: boolean;
  description: string;
  architecture: string[];
  metrics: { label: string; value: string }[];
  technologies: string[];
  image: string;
  githubUrl: string;
  secondaryGithubUrl?: { label: string; url: string };
  liveUrl?: string;
  accentColor: string;
  caseStudyKey?: "inspectiq" | "marketmind";
  visualTheme: "inspectiq" | "marketmind" | "insar" | "medical" | "forensics" | "splicing" | "campus" | "trading" | "booking" | "ddr5" | "typing" | "ai5g" | "airbnb" | "rental";
}

export interface SkillGroup {
  id: string;
  category: string;
  tagline: string;
  accentColor: string;
  geometry: "octahedron" | "icosahedron" | "torusKnot" | "dodecahedron" | "box" | "cone" | "torus" | "cylinder";
  skills: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  cpi: string;
  coursework: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  category: "Publication" | "Award" | "Competitive Programming" | "Scholarship" | "Leadership";
  description: string;
  highlights?: string[];
}

export type CertificateCategory =
  | "internship"
  | "certification"
  | "award"
  | "paper"
  | "recommendation";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  credentialId: string;
  category: CertificateCategory;
  categoryLabel: string;
  previewImage: string;
  pdfUrl?: string;
  verifyUrl?: string;
  summary: string;
}
