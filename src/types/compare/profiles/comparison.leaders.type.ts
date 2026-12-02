import { GitHubUserPreview } from '../index';

export interface ComparisonLeadersProps {
  userA: GitHubUserPreview;
  userB: GitHubUserPreview;
  contributionsA: number;
  contributionsB: number;
  className?: string;
  style?: React.CSSProperties;
}
