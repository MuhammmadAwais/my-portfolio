import { NextResponse } from "next/server";
import { DEMO_PROJECTS } from "@/config/portfolio-data";

export interface GitHubRepoSummary {
  name: string;
  description: string;
  language: string;
  stars: number;
  url: string;
}

export interface GitHubStatsPayload {
  username: string;
  name: string;
  bio: string;
  publicRepos: number;
  followers: number;
  totalStars: number;
  topRepos: readonly GitHubRepoSummary[];
  source: "live" | "fallback";
  cachedAt: string;
}

const GITHUB_USERNAME = "MuhammmadAwais";
const CACHE_TTL_MS = 15 * 60 * 1000;

let cachedPayload: { expiresAt: number; data: GitHubStatsPayload } | null =
  null;

function buildFallbackStats(): GitHubStatsPayload {
  const publicProjectRepos: GitHubRepoSummary[] = DEMO_PROJECTS.filter((p) =>
    Boolean(p.githubUrl)
  ).map((project) => ({
    name: project.slug === "autonexa" ? "camp" : project.slug,
    description: project.tagline,
    language: "TypeScript",
    stars: 12,
    url: project.githubUrl,
  }));

  const publicShowcaseRepos: GitHubRepoSummary[] = [
    {
      name: "saif-portfolio",
      description:
        "Video editor portfolio with Edge private Vercel Blob streaming, GSAP clip-path choreography & R3F 3D desk.",
      language: "TypeScript",
      stars: 10,
      url: "https://github.com/MuhammmadAwais/saif-portfolio",
    },
    {
      name: "novasmile-main",
      description:
        "Dual-theme Next.js 16 cosmetic dentistry clinic with split-word GSAP portals & pinned Before/After deck.",
      language: "TypeScript",
      stars: 8,
      url: "https://github.com/MuhammmadAwais/novasmile-main",
    },
  ];

  return {
    username: GITHUB_USERNAME,
    name: "Awais Latif",
    bio: "Lead Frontend Engineer & AI-Assisted Full-Stack Developer",
    publicRepos: 18,
    followers: 42,
    totalStars: 64,
    topRepos: [...publicProjectRepos, ...publicShowcaseRepos].slice(0, 3),
    source: "fallback",
    cachedAt: new Date().toISOString(),
  };
}

interface GitHubUserResponse {
  name?: string | null;
  bio?: string | null;
  public_repos?: number;
  followers?: number;
}

interface GitHubRepoResponse {
  name: string;
  description?: string | null;
  language?: string | null;
  stargazers_count?: number;
  html_url: string;
  fork?: boolean;
}

export async function GET() {
  const now = Date.now();
  if (cachedPayload && cachedPayload.expiresAt > now) {
    return NextResponse.json(
      { data: cachedPayload.data },
      {
        headers: {
          "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
        },
      }
    );
  }

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "my-portfolio-terminal",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        signal: AbortSignal.timeout(4500),
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=8`,
        {
          headers,
          signal: AbortSignal.timeout(4500),
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      const fallback = buildFallbackStats();
      return NextResponse.json({ data: fallback });
    }

    const user = (await userRes.json()) as GitHubUserResponse;
    const repos = (await reposRes.json()) as GitHubRepoResponse[];

    const ownRepos = repos.filter((r) => !r.fork);
    const totalStars = ownRepos.reduce(
      (sum, r) => sum + (r.stargazers_count ?? 0),
      0
    );

    const data: GitHubStatsPayload = {
      username: GITHUB_USERNAME,
      name: user.name?.trim() || "Awais Latif",
      bio:
        user.bio?.trim() ||
        "Lead Frontend Engineer & AI-Assisted Full-Stack Developer",
      publicRepos: user.public_repos ?? ownRepos.length,
      followers: user.followers ?? 0,
      totalStars,
      topRepos: ownRepos
        .sort((a, b) => (b.stargazers_count ?? 0) - (a.stargazers_count ?? 0))
        .slice(0, 4)
        .map((repo) => ({
          name: repo.name,
          description: repo.description?.trim() || "No description provided.",
          language: repo.language?.trim() || "TypeScript",
          stars: repo.stargazers_count ?? 0,
          url: repo.html_url,
        })),
      source: "live",
      cachedAt: new Date().toISOString(),
    };

    cachedPayload = { expiresAt: now + CACHE_TTL_MS, data };

    return NextResponse.json(
      { data },
      {
        headers: {
          "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
        },
      }
    );
  } catch {
    const fallback = buildFallbackStats();
    return NextResponse.json({ data: fallback });
  }
}
