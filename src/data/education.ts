import type { AchievementItem, EducationItem } from "./types";

export const EDUCATION: EducationItem = {
  institution: "Indian Institute of Information Technology (IIIT) Vadodara",
  degree: "B.Tech in Computer Science and Engineering",
  period: "Aug 2023 – May 2027 (Expected)",
  location: "Gandhinagar, India",
  cpi: "7.03 / 10",
  coursework: [
    "Machine Learning",
    "Artificial Intelligence",
    "Image Processing",
    "Data Structures & Algorithms (DSA)",
    "Object-Oriented Programming (OOP)",
    "Database Management Systems (DBMS)",
    "Operating Systems",
    "Computer Networks",
    "Cyber Security",
    "Cloud Computing",
    "AI in 5G",
  ],
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "best-intern-iitp",
    title: "Best Intern Award",
    issuer: "IMPACT Lab, IIT Patna",
    period: "Jul 2026",
    category: "Award",
    description:
      "Awarded Best Intern for engineering the Multi-Temporal InSAR landslide pipeline and shipping the LLM-powered AI Landslide Assessment System.",
  },
  {
    id: "competitive-programming",
    title: "Competitive Programming — 400+ Problems Solved",
    issuer: "LeetCode • CodeChef • GeeksforGeeks",
    period: "Ongoing",
    category: "Competitive Programming",
    description:
      "LeetCode Knight (1600+ rating), CodeChef 1450+, and GeeksforGeeks 1683 (Top 29%) across algorithmic problem solving and data structures.",
  },
  {
    id: "ntse-scholar",
    title: "NTSE Scholar — State Rank 25th of 10,000+",
    issuer: "National Talent Search Examination",
    period: "Feb 2020 – May 2022",
    category: "Scholarship",
    description:
      "Selected among top 25 state-level scholars out of 10,000+ participants in the National Talent Search Examination.",
  },
  {
    id: "stockops-secretary",
    title: "Secretary, StockOps – Finance Club",
    issuer: "IIIT Vadodara • Promoted from Joint Secretary",
    period: "Aug 2024 – Apr 2026",
    category: "Leadership",
    description:
      "Promoted from Joint Secretary to Secretary to lead financial literacy initiatives, club operations, and student finance events at IIIT Vadodara.",
    highlights: [
      "Progressed from Joint Secretary to Secretary, taking ownership of club planning, team coordination, and event execution.",
      "Organized campus finance events and market-oriented sessions (including Holotrade) to build practical financial and analytical engagement.",
      "Coordinated workshops, peer learning activities, and cross-team student outreach to strengthen club participation.",
    ],
  },
  {
    id: "welfare-committee",
    title: "Member, Student Welfare Committee",
    issuer: "IIIT Vadodara",
    period: "Aug 2024 – Apr 2025",
    category: "Leadership",
    description:
      "Contributed as an active committee member supporting student welfare initiatives and institute-wide campus coordination at IIIT Vadodara.",
    highlights: [
      "Coordinated campus events, scheduling, and logistics alongside student representatives and organizing teams.",
      "Served as an interface between students and event coordinators to help deliver smooth, well-structured campus programs.",
      "Supported day-of operations, volunteer teamwork, and student engagement across institute activities.",
    ],
  },
];
