import clsx from 'clsx';
import { Activity } from 'lucide-react';

import CompareLeaderItem from './CompareLeaderItem';

import {
  ComparisonLeader,
  ComparisonLeadersType,
} from '@/types/compare/profiles';
import { GitHubUserPreview } from '@/types/compare';
import { ComparisonLeadersProps } from '@/types/compare/profiles/comparison.leaders.type';

import '../../../styles/components/compare/profiles/ComparisonLeaders.scss';

const getLeader = (valueA: number, valueB: number): ComparisonLeader => {
  if (valueA === valueB) return 'tie';

  return valueA > valueB ? 'A' : 'B';
};

const buildComparisonLeaders = (
  userA: GitHubUserPreview,
  userB: GitHubUserPreview,
  contributionA: number,
  contributionB: number,
): ComparisonLeadersType => ({
  repositories: getLeader(userA.public_repos, userB.public_repos),
  followers: getLeader(userA.followers, userB.followers),
  activity: getLeader(contributionA, contributionB),
});

const ComparisonLeaders = ({
  userA,
  userB,
  contributionsA,
  contributionsB,
  className,
  style,
}: ComparisonLeadersProps) => {
  const leaders = buildComparisonLeaders(
    userA,
    userB,
    contributionsA,
    contributionsB,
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
          label='Most active'
          leader={leaders.activity}
          userA={userA}
          userB={userB}
          valueA={contributionsA}
          valueB={contributionsB}
        />
      </div>

      <p className='comparison-leaders__note'>
        Activity is based on contributions over the last 12 months.
      </p>
    </div>
  );
};

export default ComparisonLeaders;
