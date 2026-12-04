import { ComparisonLeader } from './index';
import { GitHubUserPreview } from '../index';

export interface CompareLeaderItemProps {
  label: string;
  leader: ComparisonLeader;
  userA: GitHubUserPreview;
  userB: GitHubUserPreview;
  valueA: Date | null | number;
  valueB: Date | null | number;
  className?: string;
  style?: React.CSSProperties;
}
