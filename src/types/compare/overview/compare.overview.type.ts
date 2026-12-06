import { OverviewRepository } from './index';
import { GitHubUserPreview } from '../index';

export interface CompareOverviewProps {
  userA: GitHubUserPreview;
  userB: GitHubUserPreview;
  repositoriesA: OverviewRepository[];
  repositoriesB: OverviewRepository[];
}
