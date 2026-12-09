import { CalendarDays } from 'lucide-react';

import { formatDate } from '@/utils/formatDate';
import { GitHubProfile } from '@/types/dashboard';

import '../../../styles/components/profile/hero/ProfileIdentity.scss';

interface ProfileIdentityProps {
  profile: GitHubProfile;
  displayName: string;
}

const ProfileIdentity = ({ profile, displayName }: ProfileIdentityProps) => {
  return (
    <div className='profile-identity'>
      <div className='profile-identity__container'>
        <h1 className='profile-identity__container--name'>{displayName}</h1>

        <a
          href={profile.html_url}
          target='_blank'
          rel='noopener noreferrer'
          className='profile-identity__container--username'
        >
          @{profile.login}
        </a>

        {profile.bio && (
          <p className='profile-identity__container--bio'>{profile.bio}</p>
        )}

        <div className='profile-identity__container--membership'>
          <CalendarDays
            size={15}
            strokeWidth={1.8}
            role='img'
            aria-hidden='true'
            focusable='false'
          />

          <span>
            Member since <strong>{formatDate(profile.created_at, true)}</strong>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProfileIdentity;
