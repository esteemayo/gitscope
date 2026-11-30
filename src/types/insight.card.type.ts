import { CompareInsight, CompareInsightUser } from './compare';

export interface InsightCardProps extends CompareInsight {
  userA: CompareInsightUser;
  userB: CompareInsightUser;
}
