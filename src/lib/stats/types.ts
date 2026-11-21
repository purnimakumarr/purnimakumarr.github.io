export interface GithubStats {
  repos: number;
  followers: number;
  contributions: number;
}

export interface LeetCodeStats {
  solved: number;
  easy: number;
  medium: number;
  hard: number;
  badges: string[];
}

export interface LiveStats {
  github: GithubStats;
  leetcode: LeetCodeStats;
}
