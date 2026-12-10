import { GitHubUser } from '../index';

export interface ProfileHeroProps {
  profile: GitHubUser;
  className?: string;
  style?: React.CSSProperties;
}
