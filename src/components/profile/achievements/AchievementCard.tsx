'use client';

import clsx from 'clsx';
import { BadgeCheck } from 'lucide-react';

import { AchievementCardProps } from '@/types/profile/achievements/achievement.card.type';
import '../../../styles/components/profile/achievements/AchievementCard.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color': string;
};

const AchievementCard = ({
  icon: Icon,
  title,
  description,
  accentColor,
  metricLabel,
  metricValue,
  className = '',
  style,
}: AchievementCardProps) => {
  return (
    <article
      className={clsx('achievement-card', className)}
      style={
        {
          '--accent-color': accentColor,
          ...style,
        } as CustomCSSProperties
      }
    >
      <div className='achievement-card__header'>
        <div className='achievement-card__header--icon' aria-hidden='true'>
          <Icon
            size={24}
            strokeWidth={1.8}
            role='img'
            aria-hidden='true'
            focusable='false'
          />
        </div>

        <span
          className='achievement-card__header--unlocked-icon'
          aria-label='Unlocked'
        >
          <BadgeCheck
            size={18}
            strokeWidth={1.8}
            role='img'
            aria-hidden='true'
            focusable='false'
          />
        </span>
      </div>

      <div className='achievement-card__body'>
        <h3 className='achievement-card__body--title'>{title}</h3>

        <p className='achievement-card__body--description'>{description}</p>
      </div>

      <div className='achievement-card__footer'>
        <span className='achievement-card__footer--label'>{metricLabel}</span>

        <span className='achievement-card__footer--value'>{metricValue}</span>
      </div>
    </article>
  );
};

export default AchievementCard;
