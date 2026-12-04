'use client';

import clsx from 'clsx';
import { UsersRound } from 'lucide-react';

import CompareProfileCard from './CompareProfileCard';
import SectionHeader from '../../ui/SectionHeader';
import DeveloperRepositories from './DeveloperRepositories';
import ComparisonLeaders from './ComparisonLeaders';

import { CompareProfilesProps } from '@/types/compare/profiles/compare.profiles.type';
import '../../../styles/components/compare/profiles/CompareProfiles.scss';

const CompareProfiles = ({
  userA,
  userB,
  repositoriesA,
  repositoriesB,
  className = '',
  style,
}: CompareProfilesProps) => {
  return (
    <section className={clsx('compare-profiles', className)} style={style}>
      <div className='compare-profiles__container'>
        <SectionHeader
          icon={UsersRound}
          title='Developer profiles'
          description='A closer look at both developers'
        />

        <div className='compare-profiles__users'>
          <CompareProfileCard user={userA} />

          <CompareProfileCard user={userB} />
        </div>

        <div className='compare-profiles__repositories'>
          <DeveloperRepositories user={userA} repositories={repositoriesA} />

          <DeveloperRepositories user={userB} repositories={repositoriesB} />
        </div>

        <ComparisonLeaders
          userA={userA}
          userB={userB}
          repositoriesA={repositoriesA}
          repositoriesB={repositoriesB}
        />
      </div>
    </section>
  );
};

export default CompareProfiles;
