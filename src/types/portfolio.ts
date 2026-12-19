export type SkillCategoryId =
  | "programming"
  | "aiml"
  | "development"
  | "tools"
  | "other";

export interface SkillItem {
  name: string;
  projects: string[];
  note?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  shortLabel: string;
  accentHex: string;
  summary: string;
  connectedTo: SkillCategoryId[];
  items: SkillItem[];
}

export interface ProjectCaseStudy {
  id: string;
  repoName: string;
  title: string;
  tagline: string;
  category: "AI & Security" | "Full-Stack" | "Civic & HealthTech" | "Interactive & Game";
  featured?: boolean;
  isFork: false;
  awardBadge?: string;
  description: string;
  problemStatement: string;
  solution: string;
  contribution: string;
  keyFeatures: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  previewImage?: string;
  previewCaption: string;
  primaryLanguage: string;
  defaultStars: number;
  updatedAt: string;
  accentColor: string;
  architectureHighlights: string[];
}

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  fork: boolean;
  htmlUrl: string;
  homepage: string | null;
  updatedAt: string;
}

export interface GitHubProfilePayload {
  source: "live" | "fallback";
  fetchedAt: string;
  username: string;
  avatarUrl: string;
  publicReposCount: number;
  originalReposCount: number;
  forkedReposCount: number;
  totalStars: number;
  topLanguages: { name: string; count: number }[];
  repos: GitHubRepoSummary[];
}
