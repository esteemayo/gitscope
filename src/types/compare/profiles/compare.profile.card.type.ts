import { GitHubUserPreview } from '../index';

export interface CompareProfileCardProps {
  user: GitHubUserPreview;
  className?: string;
  style?: React.CSSProperties;
}
