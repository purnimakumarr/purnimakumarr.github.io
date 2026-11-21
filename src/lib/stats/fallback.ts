import type { LiveStats } from './types';

// Last-known-good snapshot used when GitHub/LeetCode are unreachable. Not auto-synced; bump occasionally.
export const FALLBACK_STATS: LiveStats = {
  github: { repos: 17, followers: 24, contributions: 67 },
  leetcode: {
    solved: 192,
    easy: 110,
    medium: 75,
    hard: 7,
    badges: ['50 Days Badge 2024', 'Top SQL 50', 'Introduction to Pandas'],
  },
};
