import { ChartColumnIncreasing } from 'lucide-react';

import CompareStat from './CompareStat';
import SectionHeader from '@/components/ui/SectionHeader';

import { CompareOverviewProps } from '@/types/compare/overview/compare.overview.type';
import '../../../styles/components/compare/overview/CompareOverview.scss';

const CompareOverview = ({
  userA,
  userB,
  repositoriesA,
  repositoriesB,
}: CompareOverviewProps) => {
  const totalStarsA = repositoriesA.reduce(
    (sum, repository) => sum + repository.stargazers_count,
    0,
  );

  const totalStarsB = repositoriesB.reduce(
    (sum, repository) => sum + repository.stargazers_count,
    0,
  );

  const totalForksA = repositoriesA.reduce(
    (sum, repository) => sum + repository.forks_count,
    0,
  );

  const totalForksB = repositoriesB.reduce(
    (sum, repository) => sum + repository.forks_count,
    0,
  );

  return (
    <section className='compare-overview'>
      <div className='compare-overview__container'>
        <SectionHeader
          icon={ChartColumnIncreasing}
          title='Compare overview'
          description='Key GitHub metrics side-by-side'
        />

        <div className='compare-overview__widgets'>
          <CompareStat
            label='Stars'
            valueA={totalStarsA}
            valueB={totalStarsB}
            userA={userA}
            userB={userB}
          />

          <CompareStat
            label='Repositories'
            valueA={userA.public_repos}
            valueB={userB.public_repos}
            userA={userA}
            userB={userB}
          />

          <CompareStat
            label='Forks'
            valueA={totalForksA}
            valueB={totalForksB}
            userA={userA}
            userB={userB}
          />

          <CompareStat
            label='Followers'
            valueA={userA.followers}
            valueB={userB.followers}
            userA={userA}
            userB={userB}
          />
        </div>
      </div>
    </section>
  );
};

export default CompareOverview;
