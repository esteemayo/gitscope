import { GitHubUser } from '../index';

export interface ProfileIdentityProps extends GitHubUser {
  displayName: string;
  className?: string;
  style?: React.CSSProperties;
}
