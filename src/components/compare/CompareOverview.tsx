import { ChartColumnIncreasing } from 'lucide-react';

import CompareStat from '../ui/CompareStat';
import SectionHeader from '../ui/SectionHeader';

import { CompareOverviewProps } from '@/types/compare/compare.overview.type';
import '../../styles/components/compare/CompareOverview.scss';

const CompareOverview = ({ userA, userB }: CompareOverviewProps) => {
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
            valueA={120}
            valueB={80}
            userA={userA}
            userB={userB}
          />

          <CompareStat
            label='Repositories'
            valueA={50}
            valueB={70}
            userA={userA}
            userB={userB}
          />

          <CompareStat
            label='Forks'
            valueA={30}
            valueB={20}
            userA={userA}
            userB={userB}
          />

          <CompareStat
            label='Followers'
            valueA={80}
            valueB={210}
            userA={userA}
            userB={userB}
          />
        </div>
      </div>
    </section>
  );
};

export default CompareOverview;
