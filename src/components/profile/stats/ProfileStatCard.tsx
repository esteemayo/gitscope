'use clinet';

import clsx from 'clsx';

import Counter from '../../ui/Counter';

import { formatNumber } from '@/utils/formatNumber';
import { ProfileStat } from '@/types/profile/stats';
import { ProfileStatCardProps } from '@/types/profile/stats/profile.stat.card.type';

import '../../../styles/components/profile/stats/ProfileStatCard.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color': string;
};

const ACCENT_COLORS: Record<ProfileStat['accent'], string> = {
  purple: '#a78bfa',
  blue: '#60a5fa',
  green: '#34d399',
  amber: '#fbbf24',
};

const ProfileStatCard = ({
  icon: Icon,
  label,
  value,
  accent,
  className = '',
  style,
}: ProfileStatCardProps) => {
  const accentColor = ACCENT_COLORS[accent];

  return (
    <article
      className={clsx('profile-stat-card', className)}
      style={
        {
          '--accent-color': accentColor,
          ...style,
        } as CustomCSSProperties
      }
      aria-label={`${label}: ${formatNumber(value)}`}
    >
      <div className='profile-stat-card__rail' aria-hidden='true'>
        <span className='profile-stat-card__marker' />
      </div>

      <div className='profile-stat-card__content'>
        <div className='profile-stat-card__header'>
          <div className='profile-stat-card__header--icon' aria-hidden='true'>
            <Icon
              size={22}
              strokeWidth={2}
              role='img'
              aria-hidden='true'
              focusable='false'
            />
          </div>

          <span className='profile-stat-card__header--label'>{label}</span>
        </div>

        <div className='profile-stat-card__value'>
          <Counter value={value} />
        </div>
      </div>
    </article>
  );
};

export default ProfileStatCard;
