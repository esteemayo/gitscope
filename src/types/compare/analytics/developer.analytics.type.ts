import { AnalyticsRepository, AnalyticsUser } from './index';

export interface DeveloperAnalyticsProps {
  userA: AnalyticsUser;
  userB: AnalyticsUser;
  repositoriesA: AnalyticsRepository[];
  repositoriesB: AnalyticsRepository[];
  languageBytesA: Record<string, number>;
  languageBytesB: Record<string, number>;
  className?: string;
  style?: React.CSSProperties;
}
