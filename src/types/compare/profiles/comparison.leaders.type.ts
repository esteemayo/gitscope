import { GitHubUserPreview } from '../index';
import { CompareProfileRepository } from './index';

export interface ComparisonLeadersProps {
  userA: GitHubUserPreview;
  userB: GitHubUserPreview;
  repositoriesA: CompareProfileRepository[];
  repositoriesB: CompareProfileRepository[];
  className?: string;
  style?: React.CSSProperties;
}
