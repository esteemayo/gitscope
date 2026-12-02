import { ComparisonLeader } from './index';
import { GitHubUserPreview } from '../index';

export interface CompareLeaderItemProps {
  label: string;
  leader: ComparisonLeader;
  userA: GitHubUserPreview;
  userB: GitHubUserPreview;
  valueA: number;
  valueB: number;
  className?: string;
  style?: React.CSSProperties;
}
