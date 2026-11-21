import { unstable_cache } from 'next/cache';
import { github } from '@/lib/data/profile';
import { FALLBACK_STATS } from './fallback';
import type { GithubStats } from './types';

const REVALIDATE_SECONDS =
  Number(process.env.GITHUB_STATS_REVALIDATE_SECONDS) || 3600;
const TIMEOUT_MS = 5000;

async function fetchProfile(): Promise<
  Pick<GithubStats, 'repos' | 'followers'>
> {
  const res = await fetch(`https://api.github.com/users/${github.handle}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      ...(process.env.GITHUB_TOKEN && {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      }),
    },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`GitHub REST responded ${res.status}`);
  const data = await res.json();
  if (
    typeof data.public_repos !== 'number' ||
    typeof data.followers !== 'number'
  ) {
    throw new Error('Unexpected GitHub REST response shape');
  }
  return { repos: data.public_repos, followers: data.followers };
}

async function fetchContributions(): Promise<number> {
  if (!process.env.GITHUB_TOKEN) throw new Error('GITHUB_TOKEN is not set');
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    },
    body: JSON.stringify({
      query: `query($login: String!) {
        user(login: $login) {
          contributionsCollection { contributionCalendar { totalContributions } }
        }
      }`,
      variables: { login: github.handle },
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`GitHub GraphQL responded ${res.status}`);
  const json = await res.json();
  const total =
    json?.data?.user?.contributionsCollection?.contributionCalendar
      ?.totalContributions;
  if (typeof total !== 'number')
    throw new Error('Unexpected GitHub GraphQL response shape');
  return total;
}

// Throws on failure so unstable_cache never stores a fallback for the full revalidate window.
const fetchLive = unstable_cache(
  async (): Promise<GithubStats> => {
    const [profile, contributions] = await Promise.all([
      fetchProfile(),
      fetchContributions().catch((error) => {
        console.error(
          '[stats] GitHub contributions failed, using fallback value:',
          error,
        );
        return FALLBACK_STATS.github.contributions;
      }),
    ]);
    return { ...profile, contributions };
  },
  ['github-stats'],
  { revalidate: REVALIDATE_SECONDS },
);

export async function getGithubStats(): Promise<GithubStats> {
  try {
    return await fetchLive();
  } catch (error) {
    console.error('[stats] GitHub fetch failed, using fallback:', error);
    return FALLBACK_STATS.github;
  }
}
