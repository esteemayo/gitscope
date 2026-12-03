import { GitHubUserPreview } from '../index';
import { CompareProfileRepository } from './index';

export interface CompareProfilesProps {
  userA: GitHubUserPreview;
  userB: GitHubUserPreview;
  repositoriesA: CompareProfileRepository[];
  repositoriesB: CompareProfileRepository[];
  contributionsA: number;
  contributionsB: number;
  className?: string;
  style?: React.CSSProperties;
}
