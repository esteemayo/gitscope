import clsx from 'clsx';

import ProfileHeading from '../ProfileHeading';
import AchievementCard from './AchievementCard';

import { AchievementsProps } from '@/types/profile/achievements/achievements.type';
import '../../../styles/components/profile/achievements/Achievements.scss';

const Achievements = ({
  achievements,
  className = '',
  style,
}: AchievementsProps) => {
  if (!achievements.length) return null;

  return (
    <section
      className={clsx('achievements', className)}
      style={style}
      aria-labelledby='achievements-title'
    >
      <div className='achievements__container'>
        <header className='achievements__header'>
          <ProfileHeading
            id='achievements-title'
            title='Achievements'
            description="Milestones you've earned on GitHub."
          />

          <span className='achievements__header--count'>
            {achievements.length} unlocked
          </span>
        </header>

        <div className='achievements__grid'>
          {achievements.map((achievement) => (
            <AchievementCard key={achievement.id} {...achievement} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
