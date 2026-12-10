import clsx from 'clsx';
import { CalendarDays } from 'lucide-react';

import { formatDate } from '@/utils/formatDate';
import { ProfileIdentityProps } from '@/types/profile/hero/profile.identity.type';

import '../../../styles/components/profile/hero/ProfileIdentity.scss';

const ProfileIdentity = ({
  bio,
  login,
  html_url,
  created_at,
  displayName,
  className = '',
  style,
}: ProfileIdentityProps) => {
  return (
    <div className={clsx('profile-identity', className)} style={style}>
      <div className='profile-identity__container'>
        <h1 className='profile-identity__container--name'>{displayName}</h1>

        <a
          href={html_url}
          target='_blank'
          rel='noopener noreferrer'
          className='profile-identity__container--username'
        >
          @{login}
        </a>

        {bio && <p className='profile-identity__container--bio'>{bio}</p>}

        <div className='profile-identity__container--membership'>
          <CalendarDays
            size={15}
            strokeWidth={1.8}
            role='img'
            aria-hidden='true'
            focusable='false'
          />

          <span>
            Member since <strong>{formatDate(created_at, true)}</strong>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProfileIdentity;
