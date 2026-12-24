import { type LucideIcon } from 'lucide-react';

export interface AchievementType {
  id: string;
  icon: LucideIcon | React.ComponentType;
  title: string;
  description: string;
  accentColor: string;
  metricLabel: string;
  metricValue: string;
}
