export type InsightKey =
  | 'repository-impact'
  | 'activity-consistency'
  | 'community-impact'
  | 'technology-diversity';

export type InsightWinner = 'A' | 'B' | 'tie';

export type LeaderBadgeVariant = 'repositories' | 'followers' | 'activity';

export type GitHubUserPreview = {
  login: string;
  avatar_url?: string;
  name: string | null;
  location?: string;
  company?: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
};

export interface CompareInsight {
  id: InsightKey;
  title: string;
  description: string;
  valueA: number;
  valueB: number;
  displayA: string;
  displayB: string;
  accentColor: string;
}

export interface CompareInsightMetrics {
  starsA: number;
  starsB: number;
  reposA: number;
  reposB: number;
  forksA: number;
  forksB: number;
  activeWeeksA: number;
  activeWeeksB: number;
  languagesA: string[];
  languagesB: string[];
}

export interface CompareInsightUser {
  name?: string | null;
  login: string;
  avatar_url?: string;
}
