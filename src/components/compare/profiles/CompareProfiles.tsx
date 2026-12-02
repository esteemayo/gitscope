'use client';

import SectionHeader from '../../ui/SectionHeader';
import UserIcon from '../../icons/UserIcon';
import CompareProfileCard from '../CompareProfileCard';
import ComparisonLeaders from './ComparisonLeaders';
import DeveloperRepositories from './DeveloperRepositories';

import { getLeaderBadge } from '@/utils/compare/getLeaderBadge';
import { mostRecentRepo } from '@/utils/compare/mostRecentRepo';

import { CompareProfilesProps } from '@/types/compare/profiles/compare.profiles.type';
import '../../../styles/components/compare/profiles/CompareProfiles.scss';

const CompareProfiles = ({
  userA,
  userB,
  repositoriesA,
  repositoriesB,
}: CompareProfilesProps) => {
  return (
    <section className='compare-profiles'>
      <div className='compare-profiles__container'>
        <SectionHeader
          icon={UserIcon}
          title='Developer profiles'
          description='A closer look at both developers'
        />

        <div className='compare-profiles__users'>
          {/* CompareProfileCard */}
          {/* CompareProfileCard */}
        </div>

        <div className='compare-profiles__repositories'>
          <DeveloperRepositories user={userA} repositories={repositoriesA} />

          <DeveloperRepositories user={userB} repositories={repositoriesB} />
        </div>

        <ComparisonLeaders
          userA={userA}
          userB={userB}
          contributionsA={300}
          contributionsB={500}
        />
      </div>
    </section>
  );
};

export default CompareProfiles;
