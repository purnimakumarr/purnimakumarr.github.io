import { getGithubStats } from './github';
import { getLeetCodeStats } from './leetcode';
import type { LiveStats } from './types';

export async function getLiveStats(): Promise<LiveStats> {
  const [github, leetcode] = await Promise.all([getGithubStats(), getLeetCodeStats()]);
  return { github, leetcode };
}

export type { GithubStats, LeetCodeStats, LiveStats } from './types';
