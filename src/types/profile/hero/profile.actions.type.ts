import { GitHubUser } from '../index';

export interface ProfileActionsProps extends GitHubUser {
  className?: string;
  style?: React.CSSProperties;
}
