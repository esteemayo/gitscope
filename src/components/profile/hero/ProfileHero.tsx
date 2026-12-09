'use client';

import ProfileActions from './ProfileActions';
import ProfileAvatar from './ProfileAvatar';
import ProfileIdentity from './ProfileIdentity';

import { formatDate } from '@/utils/formatDate';
import { GithubUser } from '@/types/profile';
import { GitHubProfile } from '@/types/dashboard';

import '../../../styles/components/profile/hero/ProfileHero.scss';

interface ProfileHeroProps {
  profile: GitHubProfile;
}

const ProfileHero = ({ profile }: ProfileHeroProps) => {
  const displayName = profile.name || profile.login;

  return (
    <section className='profile-hero' aria-labelledby='profile-hero-title'>
      <div className='profile-hero__banner'>
        <div className='profile-hero__container'>
          <div className='profile-hero__decoration' aria-hidden='true'>
            <span className='profile-hero__orb profile-hero__orb--one' />

            <span className='profile-hero__orb profile-hero__orb--two' />

            <span className='profile-hero__orb profile-hero__orb--three' />

            <span className='profile-hero__grid' />
          </div>

          <div className='profile-hero__content'>
            <ProfileAvatar profile={profile} displayName={displayName} />

            <ProfileIdentity profile={profile} displayName={displayName} />
          </div>

          <ProfileActions profile={profile} />
        </div>
      </div>
    </section>
  );
};

export default ProfileHero;
