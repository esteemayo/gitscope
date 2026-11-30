import { CompareInsight, CompareInsightMetrics } from '@/types/compare';

const getAverage = (total: number, count: number) =>
  count > 0 ? total / count : 0;

const getUniqueLanguages = (languages: string[]) => {
  return new Set(
    languages.filter(Boolean).map((language) => language.trim().toLowerCase()),
  ).size;
};

export const buildCompareInsights = (
  metrics: CompareInsightMetrics,
): CompareInsight[] => {
  const starsPerRepoA = getAverage(metrics.starsA, metrics.reposA);
  const starsPerRepoB = getAverage(metrics.starsB, metrics.reposB);

  const forksPerRepoA = getAverage(metrics.forksA, metrics.reposA);
  const forksPerRepoB = getAverage(metrics.forksB, metrics.reposB);

  const languagesA = getUniqueLanguages(metrics.languagesA);
  const languagesB = getUniqueLanguages(metrics.languagesB);

  return [
    {
      id: 'repository-impact',
      title: 'Repository Impact',
      description: 'Average stars per public repository',
      valueA: starsPerRepoA,
      valueB: starsPerRepoB,
      displayA: `${starsPerRepoA.toFixed(1)} stars / repo`,
      displayB: `${starsPerRepoB.toFixed(1)} stars / repo`,
      accentColor: '#'
    },
    {
      id: 'activity-consistency',
      title: 'Activity Consistency',
      description: 'Active weeks over the last 52 weeks',
      valueA: metrics.activeWeeksA,
      valueB: metrics.activeWeeksB,
      displayA: `${metrics.activeWeeksA} / 52 weeks`,
      displayB: `${metrics.activeWeeksB} / 52 weeks`,
      accentColor: '#'
    },
    {
      id: 'community-impact',
      title: 'Community Impact',
      description: 'Average forks per public repoitory',
      valueA: forksPerRepoA,
      valueB: forksPerRepoB,
      displayA: `${forksPerRepoA.toFixed(1)} forks / repo`,
      displayB: `${forksPerRepoB.toFixed(1)} forks / repo`,
      accentColor: '#'
    },
    {
      id: 'technology-diversity',
      title: 'Technology Diversity',
      description: 'Distinct languages across public repositories',
      valueA: languagesA,
      valueB: languagesB,
      displayA: `${languagesA} languages`,
      displayB: `${languagesB} languages`,
      accentColor: '#'
    },
  ];
};
