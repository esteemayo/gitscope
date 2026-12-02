import { GitHubUserPreview } from '../index';
import { CompareProfileRepository } from './index';

export interface DeveloperRepositoriesProps {
  user: GitHubUserPreview;
  repositories: CompareProfileRepository[];
  className?: string;
  style?: React.CSSProperties;
}
