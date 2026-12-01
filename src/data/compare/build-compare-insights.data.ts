import { CompareInsight, CompareInsightMetrics } from '@/types/compare';

const getAverage = (total: number, count: number) =>
  count > 0 ? total / count : 0;

const getUniqueLanguages = (languages: string[]) => {
  return new Set(
    languages.filter(Boolean).map((language) => language.trim().toLowerCase()),
  ).size;
};

const getYearsOnGitHub = (createdAt: string): number => {
  const currentDate = new Date()
  const createdDate = new Date(createdAt)

  if (Number.isNaN(createdDate)) {
    return 0
  }

  let years = currentDate.getFullYear() - createdDate.getFullYear()

  const anniversary = new Date(currentDate.getFullYear(), createdDate.getMonth(), createdDate.getDate())

  if (currentDate < anniversary) {
    years--
  }

  return Math.max(0, years)
}

export const buildCompareInsights = (
  metrics: CompareInsightMetrics,
): CompareInsight[] => {
  const starsPerRepoA = getAverage(metrics.starsA, metrics.reposA);
  const starsPerRepoB = getAverage(metrics.starsB, metrics.reposB);

  const forksPerRepoA = getAverage(metrics.forksA, metrics.reposA);
  const forksPerRepoB = getAverage(metrics.forksB, metrics.reposB);

  const languagesA = getUniqueLanguages(metrics.languagesA);
  const languagesB = getUniqueLanguages(metrics.languagesB);

  const yearsA = getYearsOnGitHub(metrics.createdAtA)
  const yearsB = getYearsOnGitHub(metrics.createdAtB)

  return [
    {
      id: 'repository-impact',
      title: 'Repository Impact',
      description: 'Average stars per public repository',
      valueA: starsPerRepoA,
      valueB: starsPerRepoB,
      displayA: `${starsPerRepoA.toFixed(1)} stars / repo`,
      displayB: `${starsPerRepoB.toFixed(1)} stars / repo`,
      accentColor: '#22C55E'
    },
    {
      id: 'community-impact',
      title: 'Community Impact',
      description: 'Average forks per public repoitory',
      valueA: forksPerRepoA,
      valueB: forksPerRepoB,
      displayA: `${forksPerRepoA.toFixed(1)} forks / repo`,
      displayB: `${forksPerRepoB.toFixed(1)} forks / repo`,
      accentColor: '#F59E0B'
    },
    {
      id: 'technology-diversity',
      title: 'Technology Diversity',
      description: 'Distinct languages across public repositories',
      valueA: languagesA,
      valueB: languagesB,
      displayA: `${languagesA} languages`,
      displayB: `${languagesB} languages`,
      accentColor: '#4F46E5'
    },
    {
      id: 'github-experience',
      title: 'GitHub Experience',
      description: 'Time since GitHub account creation',
      valueA: yearsA,
      valueB: yearsB,
      displayA: `${yearsA} ${yearsA === 1 ? 'year' : 'years'}`,
      displayB: `${yearsB} ${yearsB === 1 ? 'year' : 'years'} `,
      accentColor: '#0EA5E9'
    },
  ];
};
