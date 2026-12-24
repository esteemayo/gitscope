import { Rocket, Star, Trophy, UsersRound } from 'lucide-react';

import { formatNumber } from '../formatNumber';

import { GitHubUser, RepositoryType } from '@/types/profile';
import { AchievementType } from '@/types/profile/achievements';

const getAccountAge = (createdAt: string) => {
  const currentDate = new Date();
  const createdDate = new Date(createdAt);

  if (Number.isNaN(createdDate.getTime())) {
    return 0;
  }

  let years = currentDate.getFullYear() - createdDate.getFullYear();

  const anniversary = new Date(
    currentDate.getFullYear(),
    createdDate.getMonth(),
    createdDate.getDate(),
  );

  if (currentDate < anniversary) {
    years--;
  }

  return Math.max(0, years);
};

export const getAchievements = (user: GitHubUser, repos: RepositoryType[]) => {
  const achievements: AchievementType[] = [];

  const totalStars = repos.reduce(
    (acc, repo) => acc + repo.stargazers_count,
    0,
  );

  const accountAge = getAccountAge(user.created_at);

  if (user.followers >= 100) {
    achievements.push({
      id: 'followers',
      icon: UsersRound,
      title: 'Community Builder',
      description: 'Reached 100 followers.',
      accentColor: '#A78BFA',
      metricLabel: 'Followers',
      metricValue: `${formatNumber(user.followers)}${user.followers < 10_000 ? '+' : ''}`,
    });
  }

  if (user.public_repos >= 50) {
    achievements.push({
      id: 'opensource',
      icon: Rocket,
      title: 'Open Source Explorer',
      description: 'Published 50+ public repositories.',
      accentColor: '#60A5FA',
      metricLabel: 'Public repositories',
      metricValue: `${formatNumber(user.public_repos)}${user.public_repos < 10_000 ? '+' : ''}`,
    });
  }

  if (accountAge >= 5) {
    achievements.push({
      id: 'veteran',
      icon: Trophy,
      title: 'Veteran Developer',
      description: 'On GitHub for 5+ years.',
      accentColor: '#34D399',
      metricLabel: 'Membership',
      metricValue: `${accountAge}+ years`,
    });
  }

  if (totalStars >= 100) {
    achievements.push({
      id: 'stars',
      icon: Star,
      title: 'Star Collector',
      description: 'Earned 100 repository stars.',
      accentColor: '#FBBF24',
      metricLabel: 'Stars earned',
      metricValue: `${formatNumber(totalStars)}${totalStars < 10_000 ? '+' : ''}`,
    });
  }

  return achievements;
};
