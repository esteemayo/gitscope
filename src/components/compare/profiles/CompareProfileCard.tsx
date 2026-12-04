import clsx from 'clsx';
import { Building2, CalendarDays, ExternalLink, MapPin } from 'lucide-react';

import UserAvatar from '@/components/ui/UserAvatar';
import CompareProfileStat from './CompareProfileStat';

import { formatDate } from '@/utils/formatDate';
import { getAvatarColor } from '@/utils/avatarColors';

import { CompareProfileStatType } from '@/types/compare/profiles';
import { CompareProfileCardProps } from '@/types/compare/profiles/compare.profile.card.type';

import '../../../styles/components/compare/profiles/CompareProfileCard.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color': string;
};

const CompareProfileCard = ({
  user,
  className = '',
  style,
}: CompareProfileCardProps) => {
  const stats: CompareProfileStatType[] = [
    {
      id: 'repositories',
      label: 'Repositories',
      value: user.public_repos,
      icon: 'repository',
      accentColor: '#3B82F6',
    },
    {
      id: 'followers',
      label: 'Followers',
      value: user.followers,
      icon: 'users',
      accentColor: '#F59E0B',
    },
    {
      id: 'following',
      label: 'Following',
      value: user.following,
      icon: 'user-round-plus',
      accentColor: '#10B981',
    },
  ];

  const displayName = user.name || user.login;
  const accentColor = getAvatarColor(displayName);

  return (
    <article
      className={clsx('compare-profile-card', className)}
      style={
        {
          '--accent-color': accentColor,
          ...style,
        } as CustomCSSProperties
      }
    >
      <div className='compare-profile-card__banner' aria-hidden='true' />

      <div className='compare-profile-card__content'>
        <div className='compare-profile-card__top'>
          <div className='compare-profile-card__avatar'>
            <UserAvatar
              src={user.avatar_url}
              size={80}
              alt={`${displayName} avatar`}
              name={user.name || user.login}
            />
          </div>

          <a
            href={user.html_url}
            target='_blank'
            rel='noopener noreferrer'
            className='compare-profile-card__github-link'
            aria-label={`View ${user.login} on GitHub`}
          >
            <ExternalLink
              size={16}
              strokeWidth={1.8}
              role='img'
              aria-hidden='true'
              focusable='false'
            />
          </a>
        </div>

        <div className='compare-profile-card__identity'>
          <h3 className='compare-profile-card__identity--name'>
            {displayName}
          </h3>

          <a
            href={user.html_url}
            target='_blank'
            rel='noopener noreferrer'
            className='compare-profile-card__identity--username'
            aria-label={`View ${user.login} on GitHub`}
          >
            <span>@{user.login}</span>
          </a>
        </div>

        {user.bio && <p className='compare-profile-card__bio'>{user.bio}</p>}

        <div className='compare-profile-card__meta'>
          {user.location && (
            <span className='compare-profile-card__meta--location'>
              <MapPin
                size={14}
                strokeWidth={1.8}
                role='img'
                aria-hidden='true'
                focusable='false'
              />
              {user.location}
            </span>
          )}

          {user.company && (
            <span className='compare-profile-card__meta--company'>
              <Building2
                size={14}
                strokeWidth={1.8}
                role='img'
                aria-hidden='true'
                focusable='false'
              />
              {user.company}
            </span>
          )}

          <span className='compare-profile-card__meta--joined'>
            <CalendarDays
              size={14}
              strokeWidth={1.8}
              role='img'
              aria-hidden='true'
              focusable='false'
            />
            Joined {formatDate(user.created_at)}
          </span>
        </div>

        <div className='compare-profile-card__stats'>
          {stats.map((stat) => (
            <CompareProfileStat key={stat.id} {...stat} />
          ))}
        </div>
      </div>
    </article>
  );
};

export default CompareProfileCard;
