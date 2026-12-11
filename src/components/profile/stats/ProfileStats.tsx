'use client';

import clsx from 'clsx';
import { FolderGit2, Star, UserRoundPlus, Users2 } from 'lucide-react';

import ProfileStatCard from './ProfileStatCard';

import { ProfileStat } from '@/types/profile/stats';
import { ProfileStatsProps } from '@/types/profile/stats/profile.stats.type';

import '../../../styles/components/profile/stats/ProfileStats.scss';

const ProfileStats = ({ stats, className = '', style }: ProfileStatsProps) => {
  const statItems: ProfileStat[] = [
    {
      id: 'followers',
      label: 'Followers',
      value: stats.followers,
      icon: Users2,
      accent: 'purple',
    },
    {
      id: 'following',
      label: 'Following',
      value: stats.following,
      icon: UserRoundPlus,
      accent: 'blue',
    },
    {
      id: 'repositories',
      label: 'Repositories',
      value: stats.repositories,
      icon: FolderGit2,
      accent: 'green',
    },
    {
      id: 'stars',
      label: 'Stars Earned',
      value: stats.stars,
      icon: Star,
      accent: 'amber',
    },
  ];

  return (
    <section
      className={clsx('profile-stats', className)}
      style={style}
      aria-label='GitHub profile statistics'
      aria-labelledby='profile-stats-title'
    >
      <div className='profile-stats__container'>
        <h2 id='profile-stats-title' className='sr-only'>
          Profile statistics
        </h2>

        <div className='profile-stats__grid'>
          {statItems.map((stat) => (
            <ProfileStatCard key={stat.id} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProfileStats;
