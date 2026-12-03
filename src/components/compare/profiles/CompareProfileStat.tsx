import clsx from 'clsx';
import {
  FolderGit2,
  UserRoundPlus,
  Users2,
  type LucideIcon,
} from 'lucide-react';

import { CompareProfileStatType } from '@/types/compare/profiles';
import { formatNumber } from '@/utils/formatNumber';
import { CompareProfileStatProps } from '@/types/compare/profiles/compare.profile.stat.type';

import '../../../styles/components/compare/profiles/CompareProfileStat.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color': string;
};

const STAT_ICONS: Record<CompareProfileStatType['icon'], LucideIcon> = {
  repository: FolderGit2,
  users: Users2,
  'user-round-plus': UserRoundPlus,
};

const CompareProfileStat = ({
  label,
  value,
  icon,
  accentColor,
  className = '',
  style,
}: CompareProfileStatProps) => {
  const Icon = STAT_ICONS[icon];

  return (
    <div
      className={clsx('compare-profile-stat', className)}
      style={
        {
          '--accent-color': accentColor,
          ...style,
        } as CustomCSSProperties
      }
    >
      <div className='compare-profile-stat__icon'>
        <Icon
          size={16}
          strokeWidth={1.8}
          role='img'
          aria-hidden='true'
          focusable='false'
        />
      </div>

      <div className='compare-profile-stat__content'>
        <strong className='compare-profile-stat__content--value'>
          {formatNumber(value)}
        </strong>

        <span className='compare-profile-stat__content--label'>{label}</span>
      </div>
    </div>
  );
};

export default CompareProfileStat;
