import { CalendarDays, Code2, GitFork, LucideIcon, Star } from 'lucide-react';

import UserAvatar from '../ui/UserAvatar';

import { InsightKey } from '@/types/compare';
import { InsightCardProps } from '@/types/insight.card.type';

import '../../styles/components/compare/CompareInsightCard.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color': string;
};

const INSIGHT_ICONS: Record<InsightKey, LucideIcon | React.ComponentType> = {
  'repository-impact': Star,
  'community-impact': GitFork,
  'technology-diversity': Code2,
  'github-experience': CalendarDays,
};

const getWinner = (valueA: number, valueB: number) => {
  if (valueA === valueB) return 'tie';

  return valueA > valueB ? 'A' : 'B';
};

const CompareInsightCard = ({
  id,
  title,
  description,
  valueA,
  valueB,
  displayA,
  displayB,
  accentColor,
  userA,
  userB,
}: InsightCardProps) => {
  const Icon = INSIGHT_ICONS[id];

  const winner = getWinner(valueA, valueB);

  const winnerUser = winner === 'A' ? userA : userB;
  const isTie = winner === 'tie';

  const winnerName = winnerUser.name || winnerUser.login;

  return (
    <article
      className={`compare-insight-card compare-insight-card--${winner.toLowerCase()}`}
      style={
        {
          '--accent-color': accentColor,
        } as CustomCSSProperties
      }
    >
      <div className='compare-insight-card__header'>
        <div className='compare-insight-card__icon'>
          <Icon
            size={18}
            strokeWidth={1.8}
            role='img'
            aria-hidden='true'
            focusable='false'
          />
        </div>

        <div className='compare-insight-card__heading'>
          <h3 className='compare-insight-card__heading--title'>{title}</h3>

          <p className='compare-insight-card__heading--description'>
            {description}
          </p>
        </div>
      </div>

      <div className='compare-insight-card__comparison'>
        <div className='compare-insight-card__profile'>
          <span className='compare-insight-card__profile--name'>
            @{userA.login}
          </span>

          <span className='compare-insight-card__profile--value'>
            {displayA}
          </span>
        </div>

        <div className='compare-insight-card__profile'>
          <span className='compare-insight-card__profile--name'>
            @{userB.login}
          </span>

          <span className='compare-insight-card__profile--value'>
            {displayB}
          </span>
        </div>
      </div>

      <div className='compare-insight-card__footer'>
        {isTie ? (
          <span className='compare-insight-card__tie'>
            Both developers are equal
          </span>
        ) : (
          <>
            <UserAvatar
              src={winnerUser.avatar_url}
              size={28}
              name={winnerName}
              alt={`${winnerName} avatar`}
              fallback='icon'
            />

            <div className='compare-insight-card__result'>
              <span className='compare-insight-card__result--winner'>
                @{winnerUser.login}
              </span>

              <span className='compare-insight-card__result--label'>
                leads in this category
              </span>
            </div>
          </>
        )}
      </div>
    </article>
  );
};

export default CompareInsightCard;
