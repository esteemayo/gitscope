export interface AnalyticsUser {
  login: string;
  name: string | null;
  followers: number;
  public_repos: number;
}

export interface AnalyticsRepository {
  stargazers_count: number;
  forks_count: number;
}
