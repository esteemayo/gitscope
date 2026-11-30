import { CompareInsight, CompareInsightUser } from './index';

export interface CompareInsightsProps {
  userA: CompareInsightUser;
  userB: CompareInsightUser;
  insights: CompareInsight[];
}
