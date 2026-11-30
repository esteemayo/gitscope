import { Lightbulb } from 'lucide-react';

import SectionHeader from '../ui/SectionHeader';
import CompareInsightCard from './CompareInsightCard';

import { getAvatarColor } from '@/utils/avatarColors';
import { CompareInsightsProps } from '@/types/compare/compare.insights.type';

import '../../styles/components/compare/CompareInsights.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color-one': string;
  '--accent-color-two': string;
};

const getWinner = (valueA: number, valueB: number) => {
  if (valueA === valueB) return 'tie';

  return valueA > valueB ? 'A' : 'B';
};

const CompareInsight = ({ userA, userB, insights }: CompareInsightsProps) => {
  const accentColorOne = getAvatarColor(userA.name || userA.login);
  const accentColorTwo = getAvatarColor(userB.name || userB.login);

  const leaders = insights.reduce(
    (result, insight) => {
      const winner = getWinner(insight.valueA, insight.valueB);

      if (winner === 'A') result.a.push(insight.title);
      if (winner === 'B') result.b.push(insight.title);

      return result;
    },
    { a: [] as string[], b: [] as string[] },
  );

  const summary =
    leaders.a.length && leaders.b.length === 0
      ? 'Both developers are equal across these insights.'
      : [
          leaders.a.length > 0
            ? `${userA.name || userA.login} leads in ${leaders.a.join(', ')}.`
            : '',
          leaders.b.length > 0
            ? `${userB.name || userB.login} leads in ${leaders.b.join(', ')}.`
            : '',
        ]
          .filter(Boolean)
          .join(' ');

  return (
    <section
      className='compare-insights'
      style={
        {
          '--accent-color-one': accentColorOne,
          '--accent-color-two': accentColorTwo,
        } as CustomCSSProperties
      }
    >
      <SectionHeader
        icon={Lightbulb}
        title='Key insights'
        description='What stands out between these two developers'
      />

      <div className='compare-insights__grid'>
        {insights.map((insight) => (
          <CompareInsightCard
            key={insight.id}
            {...insight}
            userA={userA}
            userB={userB}
          />
        ))}
      </div>

      <div className='compare-insights__takeaway'>
        <div className='compare-insights__takeaway-icon'>
          <Lightbulb
            size={18}
            strokeWidth={1.8}
            role='img'
            aria-hidden='true'
            focusable='false'
          />
        </div>

        <div className='compare-insights__takeaway-content'>
          <h3>Overall takeaway</h3>

          <p>{summary}</p>
        </div>
      </div>
    </section>
  );
};

export default CompareInsight;
