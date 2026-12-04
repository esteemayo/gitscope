export type ComparisonLeader = 'A' | 'B' | 'tie' | 'unavailable';

export type CompareProfileIcon = 'repository' | 'users' | 'user-round-plus';

export interface CompareProfileStatType {
  id: string;
  label: string;
  value: number;
  icon: CompareProfileIcon;
  accentColor: string;
}

export interface CompareProfileRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

export interface ComparisonLeadersType {
  repositories: ComparisonLeader;
  followers: ComparisonLeader;
  recentActivity: ComparisonLeader;
}
