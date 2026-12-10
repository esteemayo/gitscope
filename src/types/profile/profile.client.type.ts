import { Language } from './language';
import { GitHubUser, RepositoryType } from './index';

export interface ProfileClientProps {
  user: GitHubUser;
  languages: Language[];
  repositories: RepositoryType[];
}
