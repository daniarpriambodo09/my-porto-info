import { cacheLife } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const GITHUB_USERNAME = "daniarpriambodo09";
const MIN_YEAR = 2020;

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

export interface ContributionsApiResponse {
  year: number;
  total: number;
  longestStreak: number;
  currentStreak: number;
  bestDay: {
    date: string;
    count: number;
  };
  contributions: ContributionDay[];
}

interface RawYearData {
  total: number;
  contributions: ContributionDay[];
}

const GRAPHQL_LEVEL_MAP: Record<string, ContributionLevel> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

function clampLevel(raw: unknown): ContributionLevel {
  const n = typeof raw === "number" ? raw : Number(raw);
  if (n === 1 || n === 2 || n === 3 || n === 4) return n;
  return 0;
}

async function fetchFromGitHubGraphQL(
  year: number,
  token: string
): Promise<RawYearData | null> {
  try {
    const query = `
      query($username: String!, $from: DateTime!, $to: DateTime!) {
        user(login: $username) {
          contributionsCollection(from: $from, to: $to) {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                  contributionLevel
                }
              }
            }
          }
        }
      }
    `;

    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "daniarpriambodo-portfolio",
      },
      body: JSON.stringify({
        query,
        variables: {
          username: GITHUB_USERNAME,
          from: `${year}-01-01T00:00:00Z`,
          to: `${year}-12-31T23:59:59Z`,
        },
      }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;

    const payload = (await res.json()) as {
      data?: {
        user?: {
          contributionsCollection?: {
            contributionCalendar?: {
              totalContributions?: number;
              weeks?: Array<{
                contributionDays?: Array<{
                  date: string;
                  contributionCount: number;
                  contributionLevel: string;
                }>;
              }>;
            };
          };
        };
      };
      errors?: unknown[];
    };

    const calendar =
      payload?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar || !Array.isArray(calendar.weeks)) return null;

    const prefix = `${year}-`;
    const contributions: ContributionDay[] = [];

    for (const week of calendar.weeks) {
      for (const day of week.contributionDays ?? []) {
        if (!day.date.startsWith(prefix)) continue;
        contributions.push({
          date: day.date,
          count: day.contributionCount ?? 0,
          level: GRAPHQL_LEVEL_MAP[day.contributionLevel] ?? 0,
        });
      }
    }

    contributions.sort((a, b) => a.date.localeCompare(b.date));
    if (contributions.length === 0) return null;

    const total =
      typeof calendar.totalContributions === "number"
        ? calendar.totalContributions
        : contributions.reduce((acc, d) => acc + d.count, 0);

    return { total, contributions };
  } catch {
    return null;
  }
}

async function fetchFromPublicApi(year: number): Promise<RawYearData> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=${year}`,
    {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) {
    throw new Error(`Upstream API returned HTTP ${res.status}`);
  }

  const data = (await res.json()) as {
    total?: Record<string, number>;
    contributions?: Array<{
      date: string;
      count: number;
      level: number;
    }>;
  };

  const rawList = Array.isArray(data.contributions) ? data.contributions : [];
  const contributions: ContributionDay[] = rawList
    .map((item) => ({
      date: String(item.date),
      count: Number(item.count) || 0,
      level: clampLevel(item.level),
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const totalFromMap = data.total?.[String(year)];
  const total =
    typeof totalFromMap === "number"
      ? totalFromMap
      : contributions.reduce((acc, d) => acc + d.count, 0);

  return { total, contributions };
}

async function getCachedYearContributions(year: number): Promise<RawYearData> {
  "use cache";
  cacheLife("hours");

  const token = process.env.GITHUB_TOKEN?.trim();
  if (token && !token.startsWith("your_")) {
    const graphQlResult = await fetchFromGitHubGraphQL(year, token);
    if (graphQlResult) {
      return graphQlResult;
    }
  }

  return fetchFromPublicApi(year);
}

function computeContributionStats(
  year: number,
  raw: RawYearData,
  todayJakarta: string,
  currentYear: number
): ContributionsApiResponse {
  const { total, contributions } = raw;

  let longestStreak = 0;
  let runningStreak = 0;
  let bestDay = { date: `${year}-01-01`, count: 0 };

  for (const day of contributions) {
    if (day.date <= todayJakarta) {
      if (day.count > 0) {
        runningStreak += 1;
        if (runningStreak > longestStreak) {
          longestStreak = runningStreak;
        }
      } else {
        runningStreak = 0;
      }
    }

    if (day.count > 0 && day.count >= bestDay.count) {
      bestDay = { date: day.date, count: day.count };
    }
  }

  let currentStreak = 0;
  if (year === currentYear) {
    const elapsedDays = contributions.filter((d) => d.date <= todayJakarta);
    let idx = elapsedDays.length - 1;

    // Jika hari ini belum ada commit, periksa apakah kemarin masih aktif
    if (idx >= 0 && elapsedDays[idx].count === 0) {
      idx -= 1;
    }

    while (idx >= 0 && elapsedDays[idx].count > 0) {
      currentStreak += 1;
      idx -= 1;
    }
  }

  return {
    year,
    total,
    longestStreak,
    currentStreak,
    bestDay,
    contributions,
  };
}

export async function GET(request: NextRequest) {
  // Akses runtime API di luar try/catch agar sinyal NEXT_PRERENDER_INTERRUPTED Next.js 16 tidak tertangkap sebagai error
  const yearParam = request.nextUrl.searchParams.get("year");
  const now = new Date();
  const todayJakarta = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
  }).format(now);
  const currentYear = Number(todayJakarta.slice(0, 4)) || now.getFullYear();

  const requestedYear = yearParam ? Number(yearParam) : currentYear;

  if (
    !Number.isInteger(requestedYear) ||
    requestedYear < MIN_YEAR ||
    requestedYear > currentYear
  ) {
    return NextResponse.json(
      {
        error: `Parameter year harus berupa angka antara ${MIN_YEAR} hingga ${currentYear}.`,
      },
      { status: 400 }
    );
  }

  try {
    const raw = await getCachedYearContributions(requestedYear);
    const response = computeContributionStats(
      requestedYear,
      raw,
      todayJakarta,
      currentYear
    );

    return NextResponse.json(response);
  } catch (error: unknown) {
    console.error("[GET /api/github/contributions] Error:", error);
    return NextResponse.json(
      { error: "Gagal memuat data kontribusi GitHub." },
      { status: 502 }
    );
  }
}
