export type ComparisonLeader = 'A' | 'B' | 'tie';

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
