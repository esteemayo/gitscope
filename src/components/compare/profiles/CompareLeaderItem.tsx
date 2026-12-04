import clsx from 'clsx';

import { getAvatarColor } from '@/utils/avatarColors';
import { formatNumber } from '@/utils/formatNumber';
import { formatTimeAgo } from '@/utils/formatTimeAgo';

import { CompareLeaderItemProps } from '@/types/compare/profiles/compare.leader.item.type';
import '../../../styles/components/compare/profiles/CompareLeaderItem.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color': string;
};

const CompareLeaderItem = ({
  label,
  leader,
  userA,
  userB,
  valueA,
  valueB,
  className,
  style,
}: CompareLeaderItemProps) => {
  const isTie = leader === 'tie';
  const winner = leader === 'A' ? userA : leader === 'B' ? userB : null;

  const winnerName = winner ? winner.name || winner.login : null;
  const accentColor = getAvatarColor(winner?.name || winner?.login);

  return (
    <div
      className={clsx('compare-leader-item', className)}
      style={
        {
          '--accent-color': accentColor,
          ...style,
        } as CustomCSSProperties
      }
    >
      <div className='compare-leader-item__label'>
        <span>{label}</span>

        <strong>{isTie ? 'Tie' : winnerName}</strong>
      </div>

      <div className='compare-leader-item__values'>
        <span
          className={clsx('compare-leader-item__value', {
            'compare-leader-item__value--is-leader': leader === 'A',
          })}
        >
          {typeof valueA === 'number'
            ? formatNumber(valueA)
            : formatTimeAgo(valueA)}
        </span>

        <span className='compare-leader-item__versus'>vs</span>

        <span
          className={clsx('compare-leader-item__value', {
            'compare-leader-item__value--is-leader': leader === 'B',
          })}
        >
          {typeof valueB === 'number'
            ? formatNumber(valueB)
            : formatTimeAgo(valueB)}
        </span>
      </div>
    </div>
  );
};

export default CompareLeaderItem;
