import { NextResponse } from "next/server";
import type { GitHubProfilePayload, GitHubRepoSummary } from "@/types/portfolio";

const GITHUB_USERNAME = "mohammedaffanali";

const FALLBACK_REPOS: GitHubRepoSummary[] = [
  {
    name: "ChainTrace",
    description: "Automated Cryptocurrency Intelligence & VASP Attribution Platform",
    language: "TypeScript",
    stars: 1,
    fork: false,
    htmlUrl: "https://github.com/mohammedaffanali/ChainTrace",
    homepage: "https://chain-trace-jade.vercel.app",
    updatedAt: "2026-09-29T14:57:33Z",
  },
  {
    name: "TaxSaathi",
    description: "Independent Multilingual Indian Tax Preparation & AIS Reconciliation Platform",
    language: "TypeScript",
    stars: 1,
    fork: false,
    htmlUrl: "https://github.com/mohammedaffanali/TaxSaathi",
    homepage: "https://tax-saathi-three.vercel.app",
    updatedAt: "2026-08-27T12:34:15Z",
  },
  {
    name: "MediNova",
    description: "Enterprise Hospital Operations & Emergency Dispatch Platform",
    language: "TypeScript",
    stars: 2,
    fork: false,
    htmlUrl: "https://github.com/mohammedaffanali/MediNova",
    homepage: null,
    updatedAt: "2026-08-11T14:12:27Z",
  },
  {
    name: "FinTrack",
    description: "Personal Finance, Budgeting & Cash-Flow Analytics Platform",
    language: "TypeScript",
    stars: 1,
    fork: false,
    htmlUrl: "https://github.com/mohammedaffanali/FinTrack",
    homepage: "https://fin-track-seven-murex.vercel.app",
    updatedAt: "2026-08-09T13:53:20Z",
  },
  {
    name: "Disaster-Connect-AI",
    description: "AI-Powered Disaster Response, SOS & Shelter Coordination Platform",
    language: "TypeScript",
    stars: 1,
    fork: false,
    htmlUrl: "https://github.com/mohammedaffanali/Disaster-Connect-AI",
    homepage: null,
    updatedAt: "2026-08-09T07:18:18Z",
  },
  {
    name: "stack-and-bounce-game",
    description: "2D Physics Arcade Tower Builder with Phaser 3 & Matter.js",
    language: "TypeScript",
    stars: 1,
    fork: false,
    htmlUrl: "https://github.com/mohammedaffanali/stack-and-bounce-game",
    homepage: null,
    updatedAt: "2026-08-09T07:18:15Z",
  },
  {
    name: "smart-city-issue-reporter",
    description: "ESCI Hackathon 2nd Prize Civic Issue Reporting Platform",
    language: "HTML",
    stars: 1,
    fork: false,
    htmlUrl: "https://github.com/mohammedaffanali/smart-city-issue-reporter",
    homepage: null,
    updatedAt: "2026-08-09T07:18:14Z",
  },
  {
    name: "Farmer-Advisory-chatbot",
    description: "AI-Based Multilingual Farmer Query Support & Crop Advisory System",
    language: "JavaScript",
    stars: 0,
    fork: false,
    htmlUrl: "https://github.com/mohammedaffanali/Farmer-Advisory-chatbot",
    homepage: null,
    updatedAt: "2025-09-17T05:15:24Z",
  },
  {
    name: "rocketride-server",
    description: "Forked upstream repository (excluded from authored projects)",
    language: null,
    stars: 1,
    fork: true,
    htmlUrl: "https://github.com/mohammedaffanali/rocketride-server",
    homepage: null,
    updatedAt: "2026-08-05T13:07:02Z",
  },
];

function buildPayload(
  source: "live" | "fallback",
  avatarUrl: string,
  publicReposCount: number,
  repos: GitHubRepoSummary[]
): GitHubProfilePayload {
  const original = repos.filter((r) => !r.fork);
  const forked = repos.filter((r) => r.fork);
  const langMap = new Map<string, number>();

  for (const r of original) {
    if (r.language) {
      langMap.set(r.language, (langMap.get(r.language) ?? 0) + 1);
    }
  }

  const topLanguages = Array.from(langMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  const totalStars = original.reduce((sum, r) => sum + (r.stars || 0), 0);

  return {
    source,
    fetchedAt: new Date().toISOString(),
    username: GITHUB_USERNAME,
    avatarUrl,
    publicReposCount,
    originalReposCount: original.length,
    forkedReposCount: forked.length,
    totalStars,
    topLanguages,
    repos: original.sort((a, b) => b.stars - a.stars || b.updatedAt.localeCompare(a.updatedAt)),
  };
}

export async function GET() {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "affan-dev-portfolio",
  };

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`, {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(
        buildPayload("fallback", "https://avatars.githubusercontent.com/u/153089737?v=4", 9, FALLBACK_REPOS),
        { status: 200 }
      );
    }

    const userJson = (await userRes.json()) as {
      avatar_url?: string;
      public_repos?: number;
    };
    const reposJson = (await reposRes.json()) as Array<{
      name: string;
      description: string | null;
      language: string | null;
      stargazers_count: number;
      fork: boolean;
      html_url: string;
      homepage: string | null;
      updated_at: string;
    }>;

    const normalized: GitHubRepoSummary[] = reposJson.map((r) => ({
      name: r.name,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count ?? 0,
      fork: Boolean(r.fork),
      htmlUrl: r.html_url,
      homepage: r.homepage || null,
      updatedAt: r.updated_at,
    }));

    return NextResponse.json(
      buildPayload(
        "live",
        userJson.avatar_url || "https://avatars.githubusercontent.com/u/153089737?v=4",
        userJson.public_repos ?? normalized.length,
        normalized
      ),
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      buildPayload("fallback", "https://avatars.githubusercontent.com/u/153089737?v=4", 9, FALLBACK_REPOS),
      { status: 200 }
    );
  }
}
