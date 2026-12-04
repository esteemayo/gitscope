import clsx from 'clsx';
import { Activity } from 'lucide-react';

import CompareLeaderItem from './CompareLeaderItem';

import { ComparisonLeadersProps } from '@/types/compare/profiles/comparison.leaders.type';
import { GitHubUserPreview } from '@/types/compare';
import {
  CompareProfileRepository,
  ComparisonLeader,
  ComparisonLeadersType,
} from '@/types/compare/profiles';

import '../../../styles/components/compare/profiles/ComparisonLeaders.scss';

const getLeader = (valueA: number, valueB: number): ComparisonLeader => {
  if (valueA === valueB) return 'tie';

  return valueA > valueB ? 'A' : 'B';
};

const getDateLeader = (
  dateA: Date | null,
  dateB: Date | null,
): ComparisonLeader => {
  if (!dateA && !dateB) return 'unavailable';
  if (!dateA || !dateB) return 'unavailable';

  const timestampA = dateA.getTime();
  const timestampB = dateB.getTime();

  if (timestampA > timestampB) return 'A';
  if (timestampB > timestampA) return 'B';

  return 'tie';
};

const getLatestRepositoryUpdate = (
  repositories: CompareProfileRepository[],
): Date | null => {
  if (!repositories) return null;

  const timestamp = repositories
    .map((repository) => new Date(repository.updated_at))
    .filter((date) => !Number.isNaN(date.getTime()));

  if (!timestamp.length) return null;

  return new Date(Math.max(...timestamp.map((date) => date.getTime())));
};

const buildComparisonLeaders = (
  userA: GitHubUserPreview,
  userB: GitHubUserPreview,
  repositoriesA: CompareProfileRepository[],
  repositoriesB: CompareProfileRepository[],
): ComparisonLeadersType => ({
  repositories: getLeader(userA.public_repos, userB.public_repos),
  followers: getLeader(userA.followers, userB.followers),
  recentActivity: getDateLeader(
    getLatestRepositoryUpdate(repositoriesA),
    getLatestRepositoryUpdate(repositoriesB),
  ),
});

const ComparisonLeaders = ({
  userA,
  userB,
  repositoriesA,
  repositoriesB,
  className,
  style,
}: ComparisonLeadersProps) => {
  const leaders = buildComparisonLeaders(
    userA,
    userB,
    repositoriesA,
    repositoriesB,
  );

  return (
    <div className={clsx('comparison-leaders', className)} style={style}>
      <div className='comparison-leaders__heading'>
        <div className='comparison-leaders__header'>
          <h3 className='comparison-leaders__header--title'>
            Comparison leaders
          </h3>

          <p className='comparison-leaders__header--description'>
            Who leads in each category?
          </p>
        </div>

        <Activity
          size={16}
          strokeWidth={1.8}
          role='img'
          aria-hidden='true'
          focusable='false'
        />
      </div>

      <div className='comparison-leaders__grid'>
        <CompareLeaderItem
          label='Most repositories'
          leader={leaders.repositories}
          userA={userA}
          userB={userB}
          valueA={userA.public_repos}
          valueB={userB.public_repos}
        />

        <CompareLeaderItem
          label='Most followed'
          leader={leaders.followers}
          userA={userA}
          userB={userB}
          valueA={userA.followers}
          valueB={userB.followers}
        />

        <CompareLeaderItem
          label='Most recently updated'
          leader={leaders.recentActivity}
          userA={userA}
          userB={userB}
          valueA={getLatestRepositoryUpdate(repositoriesA)}
          valueB={getLatestRepositoryUpdate(repositoriesB)}
        />
      </div>

      <p className='comparison-leaders__note'>
        Based on the latest update to a public repository.
      </p>
    </div>
  );
};

export default ComparisonLeaders;
