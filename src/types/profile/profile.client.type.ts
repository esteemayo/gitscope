import { Language } from './language';
import { GitHubUser, RepositoryType } from './index';

export interface ProfileClientProps {
  profile: GitHubUser;
  languages: Language[];
  repositories: RepositoryType[];
}
