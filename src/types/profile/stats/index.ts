import { LucideIcon } from 'lucide-react';

export interface ProfileStatsData {
  followers: number;
  following: number;
  repositories: number;
  stars: number;
}

type StatAccentColor = 'purple' | 'blue' | 'green' | 'amber';

export interface ProfileStat {
  id: keyof ProfileStatsData;
  label: string;
  value: number;
  icon: LucideIcon | React.ComponentType;
  accent: StatAccentColor;
}
