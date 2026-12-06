import { GitHubUserPreview } from '../index';

export interface CompareStatProps {
  label: string;
  valueA: number;
  valueB: number;
  userA: GitHubUserPreview;
  userB: GitHubUserPreview;
}
