export type ComparisonLeader = 'A' | 'B' | 'tie';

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
}

export interface ComparisonLeadersType {
  repositories: ComparisonLeader;
  followers: ComparisonLeader;
  activity: ComparisonLeader;
}
