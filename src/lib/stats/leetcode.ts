import { unstable_cache } from 'next/cache';
import { leetcode } from '@/lib/data/profile';
import { FALLBACK_STATS } from './fallback';
import type { LeetCodeStats } from './types';

const REVALIDATE_SECONDS =
  Number(process.env.LEETCODE_STATS_REVALIDATE_SECONDS) || 3600;
const TIMEOUT_MS = 5000;

const QUERY = `query userStats($username: String!) {
  matchedUser(username: $username) {
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    badges { displayName }
  }
}`;

interface Submission {
  difficulty: string;
  count: number;
}

// Throws on failure so unstable_cache never stores a fallback for the full revalidate window.
const fetchLive = unstable_cache(
  async (): Promise<LeetCodeStats> => {
    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: 'https://leetcode.com',
      },
      body: JSON.stringify({
        query: QUERY,
        variables: { username: leetcode.username },
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`LeetCode responded ${res.status}`);
    const json = await res.json();
    const user = json?.data?.matchedUser;
    const submissions: Submission[] | undefined =
      user?.submitStatsGlobal?.acSubmissionNum;
    if (!Array.isArray(submissions))
      throw new Error('Unexpected LeetCode response shape');

    const count = (difficulty: string) =>
      submissions.find((item) => item.difficulty === difficulty)?.count ?? 0;
    const badges: string[] = Array.isArray(user.badges)
      ? user.badges.map((badge: { displayName: string }) => badge.displayName)
      : [];

    return {
      solved: count('All'),
      easy: count('Easy'),
      medium: count('Medium'),
      hard: count('Hard'),
      badges: badges.length ? badges : FALLBACK_STATS.leetcode.badges,
    };
  },
  ['leetcode-stats'],
  { revalidate: REVALIDATE_SECONDS },
);

export async function getLeetCodeStats(): Promise<LeetCodeStats> {
  try {
    return await fetchLive();
  } catch (error) {
    console.error('[stats] LeetCode fetch failed, using fallback:', error);
    return FALLBACK_STATS.leetcode;
  }
}
