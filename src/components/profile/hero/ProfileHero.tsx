'use client';

import clsx from 'clsx';

import ProfileActions from './ProfileActions';
import ProfileAvatar from './ProfileAvatar';
import ProfileIdentity from './ProfileIdentity';

import { ProfileHeroProps } from '@/types/profile/hero/profile.hero.type';
import '../../../styles/components/profile/hero/ProfileHero.scss';

const ProfileHero = ({ profile, className = '', style }: ProfileHeroProps) => {
  const displayName = profile.name || profile.login;

  return (
    <section
      className={clsx('profile-hero', className)}
      style={style}
      aria-labelledby='profile-hero-title'
    >
      <div className='profile-hero__banner'>
        <div className='profile-hero__container'>
          <div className='profile-hero__decoration' aria-hidden='true'>
            <span className='profile-hero__orb profile-hero__orb--one' />

            <span className='profile-hero__orb profile-hero__orb--two' />

            <span className='profile-hero__orb profile-hero__orb--three' />

            <span className='profile-hero__grid' />
          </div>

          <div className='profile-hero__content'>
            <ProfileAvatar
              imgSrc={profile.avatar_url}
              displayName={displayName}
            />

            <ProfileIdentity {...profile} displayName={displayName} />
          </div>

          <ProfileActions {...profile} />
        </div>
      </div>
    </section>
  );
};

export default ProfileHero;
