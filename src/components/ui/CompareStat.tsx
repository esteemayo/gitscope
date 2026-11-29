import clsx from 'clsx';

import UserAvatar from './UserAvatar';

import { getAvatarColor } from '@/utils/avatarColors';
import { formatNumber } from '@/utils/formatNumber';
import { compareValues } from '@/utils/compare/compareValues';

// import { activityTimeline } from '@/utils/compare/getActivityTimeline';
// import { getStats } from '@/utils/compare/getStats';
// import { getMostActiveMonth } from '@/utils/compare/getMostActiveMonth';
// import { getConsistencyScore } from '@/utils/compare/getConsistencyScore';

import { CompareStatProps } from '@/types/compare/compare.stat.type';
import '../../styles/components/CompareStat.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color-one': string;
  '--accent-color-two': string;
  '--winner-accent': string;
};

const CompareStat = ({
  label,
  valueA,
  valueB,
  userA,
  userB,
}: CompareStatProps) => {
  if (!userA || !userB) return null;

  const displayNameA = userA.name || userA.login;
  const displayNameB = userB.name || userB.login;

  const accentColorOne = getAvatarColor(displayNameA);
  const accentColorTwo = getAvatarColor(displayNameB);

  const { winner, diff } = compareValues(valueA, valueB);

  const isWinnerA = winner === 'A';
  const isWinnerB = winner === 'B';
  const isTie = winner === 'tie';

  const total = valueA + valueB;

  const aWidth = total > 0 ? (valueA / total) * 100 : 50;
  const bWidth = total > 0 ? (valueB / total) * 100 : 50;

  const winnerUser = isWinnerA ? userA : userB;
  const winnerName = winnerUser.name || winnerUser.login;

  const profileName = winnerUser.name;
  const winnerAccent = isWinnerA
    ? accentColorOne
    : isWinnerB
      ? accentColorTwo
      : '#64748B';

  const winnerClass = isWinnerA
    ? 'compare-stat__winner-a'
    : isWinnerB
      ? 'compare-stat__winner-b'
      : 'compare-stat__tie';

  return (
    <article
      className={`compare-stat ${winnerClass}`}
      style={
        {
          '--accent-color-one': accentColorOne,
          '--accent-color-two': accentColorTwo,
          '--winner-accent': winnerAccent,
        } as CustomCSSProperties
      }
    >
      <div className='compare-stat__header'>
        <h3 className='compare-stat__header--label'>{label}</h3>

        {isTie && <span className='compare-stat__header--status'>Tied</span>}
      </div>

      <div className='compare-stat__values'>
        <strong
          className={clsx('compare-stat__value', {
            'compare-stat__value--winner-a': isWinnerA,
          })}
        >
          {formatNumber(valueA)}
        </strong>

        <span className='compare-stat__versus'>vs</span>

        <strong
          className={clsx('compare-stat__value', {
            'compare-stat__value--winner-b': isWinnerB,
          })}
        >
          {formatNumber(valueB)}
        </strong>
      </div>

      <div
        className='compare-stat__bar'
        role='img'
        aria-label={`${userA.login}: ${formatNumber(valueA)}, ${userB.login}: ${formatNumber(valueB)}`}
      >
        <div className='compare-stat__bar--a' style={{ width: `${aWidth}%` }} />

        <div className='compare-stat__bar--b' style={{ width: `${bWidth}%` }} />
      </div>

      <div className='compare-stat__legend'>
        <div className='compare-stat__legend-item'>
          <span className='compare-stat__legend-dot compare-stat__legend-dot--a' />

          <span className='compare-stat__legend-username'>{userA.login}</span>
        </div>

        <div className='compare-stat__legend-item'>
          <span className='compare-stat__legend-dot compare-stat__legend-dot--b' />

          <span className='compare-stat__legend-username'>{userB.login}</span>
        </div>
      </div>

      <div className='compare-stat__footer'>
        {isTie ? (
          <div className='compare-stat__result compare-stat__result--tie'>
            <span>Both developers are equal</span>
          </div>
        ) : (
          <div className='compare-stat__result'>
            <UserAvatar
              src={winnerUser.avatar_url}
              name={profileName!}
              size={28}
              alt={`${winnerName} avatar`}
              fallback='icon'
            />

            <div className='compare-stat__result-content'>
              <span className='compare-stat__winner'>@{winnerUser.login}</span>

              <span className='compare-stat__difference'>leads by {diff}%</span>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

export default CompareStat;
