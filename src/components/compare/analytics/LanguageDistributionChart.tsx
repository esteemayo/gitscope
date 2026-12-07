import { RechartsDevtools } from '@recharts/devtools';
import clsx from 'clsx';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Code2 } from 'lucide-react';

import LanguageChartTooltip from './LanguageChartTooltip';
import { LanguageDistributionChartProps } from '@/types/compare/analytics/language.distribution.chart.type';

import '../../../styles/components/compare/analytics/LanguageDistributionChart.scss';

const buildLanguageData = (
  languageBytesA: Record<string, number>,
  languageBytesB: Record<string, number>,
) => {
  const totalA = Object.values(languageBytesA).reduce(
    (acc, bytes) => acc + bytes,
    0,
  );

  const totalB = Object.values(languageBytesB).reduce(
    (acc, bytes) => acc + bytes,
    0,
  );

  const languages = new Set([
    ...Object.keys(languageBytesA),
    ...Object.keys(languageBytesB),
  ]);

  return Array.from(languages)
    .map((language) => ({
      language,
      userA:
        totalA > 0
          ? Number(((languageBytesA[language] || 0) / totalA) * 100).toFixed(1)
          : 0,
      userB:
        totalB > 0
          ? Number(((languageBytesB[language] || 0) / totalB) * 100).toFixed(1)
          : 0,
      combined:
        (languageBytesA[language] || 0) + (languageBytesB[language] || 0),
    }))
    .sort((a, b) => b.combined - a.combined)
    .slice(0, 5);
};

const LanguageDistributionChart = ({
  userA,
  userB,
  colorA,
  colorB,
  languageBytesA,
  languageBytesB,
  className = '',
  style,
}: LanguageDistributionChartProps) => {
  const languageData = buildLanguageData(languageBytesA, languageBytesB);

  const hasLanguageData = languageData.some(
    (item) => +item.userA > 0 || +item.userB > 0,
  );

  return (
    <article
      className={clsx('language-distribution-chart', className)}
      style={style}
    >
      <div className='language-distribution-chart__header'>
        <div className='language-distribution-chart__heading'>
          <h3 className='language-distribution-chart__heading--title'>
            Technology distribution
          </h3>

          <p className='language-distribution-chart__heading--description'>
            Top languages by percentage of repository code bytes.
          </p>
        </div>

        <Code2
          size={20}
          strokeWidth={1.8}
          role='img'
          aria-hidden='true'
          focusable='false'
        />
      </div>

      {hasLanguageData ? (
        <div className='language-distribution-chart__chart'>
          <BarChart
            data={languageData}
            layout='vertical'
            style={{
              width: '100%',
              height: '100%',
            }}
            margin={{
              top: 8,
              right: 20,
              bottom: 8,
              left: 15,
            }}
            barCategoryGap='30%'
            responsive
            tabIndex={-1}
          >
            <CartesianGrid
              stroke='var(--border, #E2E8F0)'
              strokeDasharray='3 3'
              horizontal={false}
            />

            <XAxis
              type='number'
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
              tick={{
                fill: 'var(--text-muted)',
                fontSize: 12,
              }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              type='category'
              dataKey='language'
              tick={{
                fill: 'var(--text-muted)',
                fontSize: 12,
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              content={<LanguageChartTooltip />}
              cursor={{
                fill: 'var(--bg-secondary)',
                opacity: 0.5,
              }}
            />

            <Legend
              wrapperStyle={{
                fontSize: '12px',
                color: 'var(--text-muted)',
              }}
            />

            <Bar
              dataKey='userA'
              name={userA}
              fill={colorA}
              radius={[0, 4, 4, 0]}
              maxBarSize={14}
            />

            <Bar
              dataKey='userB'
              name={userB}
              fill={colorB}
              radius={[0, 4, 4, 0]}
              maxBarSize={14}
            />

            <RechartsDevtools />
          </BarChart>
        </div>
      ) : (
        <div className='language-distribution-chart__empty'>
          <Code2
            size={28}
            strokeWidth={1.8}
            className='language-distribution-chart__empty--icon'
            role='img'
            aria-hidden='true'
            focusable='false'
          />

          <p className='language-distribution-chart__empty--text'>
            Language statistics are unavailable for these profiles.
          </p>
        </div>
      )}
    </article>
  );
};

export default LanguageDistributionChart;
