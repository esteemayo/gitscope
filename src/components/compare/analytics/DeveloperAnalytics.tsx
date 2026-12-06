import clsx from 'clsx';
import { Code2, FolderGit2, GitFork, Star, Users2 } from 'lucide-react';

import MetricComparison from './MetricComparison';
import SectionHeader from '@/components/ui/SectionHeader';

import { getAvatarColor } from '@/utils/avatarColors';
import { DeveloperAnalyticsProps } from '@/types/compare/analytics/developer.analytics.type';

import '../../../styles/components/compare/analytics/DeveloperAnalytics.scss';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

type CustomCSSPropertiesA = React.CSSProperties & {
  '--accent-color-one': string;
};

type CustomCSSPropertiesB = React.CSSProperties & {
  '--accent-color-two': string;
};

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

const DeveloperAnalytics = ({
  userA,
  userB,
  repositoriesA,
  repositoriesB,
  languageBytesA,
  languageBytesB,
  className = '',
  style,
}: DeveloperAnalyticsProps) => {
  const colorA = getAvatarColor(userA.name || userA.login);
  const colorB = getAvatarColor(userB.name || userB.login);

  const totalStarsA = repositoriesA.reduce(
    (total, repository) => total + repository.stargazers_count,
    0,
  );

  const totalStarsB = repositoriesB.reduce(
    (total, repository) => total + repository.stargazers_count,
    0,
  );

  const totalForksA = repositoriesA.reduce(
    (total, repository) => total + repository.forks_count,
    0,
  );

  const totalForksB = repositoriesB.reduce(
    (total, repository) => total + repository.forks_count,
    0,
  );

  const languageData = buildLanguageData(languageBytesA, languageBytesB);

  const hasLanguageData = languageData.some(
    (item) => +item.userA > 0 || +item.userB > 0,
  );

  return (
    <section className={clsx('developer-analytics', className)} style={style}>
      <div className='developer-analytics__container'>
        <SectionHeader
          icon={Code2}
          title='Developer analytics'
          description='Compare repository performance, community reach, and technology choices.'
        />

        <div className='developer-analytics__wrapper'>
          <div className='developer-analytics__legend'>
            <span
              style={
                {
                  '--accent-color-one': colorA,
                } as CustomCSSPropertiesA
              }
            >
              {userA.login}
            </span>

            <span
              style={
                {
                  '--accent-color-two': colorB,
                } as CustomCSSPropertiesB
              }
            >
              {userB.login}
            </span>
          </div>

          <div className='developer-analytics__metrics'>
            <MetricComparison
              label='Total stars'
              valueA={totalStarsA}
              valueB={totalStarsB}
              colorA={colorA}
              colorB={colorB}
              icon={Star}
              accentColor='#3B82F6'
            />

            <MetricComparison
              label='Public repositories'
              valueA={userA.public_repos}
              valueB={userB.public_repos}
              colorA={colorA}
              colorB={colorB}
              icon={FolderGit2}
              accentColor='#F59E0B'
            />

            <MetricComparison
              label='Total forks'
              valueA={totalForksA}
              valueB={totalForksB}
              colorA={colorA}
              colorB={colorB}
              icon={GitFork}
              accentColor='#10B981'
            />

            <MetricComparison
              label='Followers'
              valueA={userA.followers}
              valueB={userB.followers}
              colorA={colorA}
              colorB={colorB}
              icon={Users2}
              accentColor='#A78BFA'
            />
          </div>

          <article className='developer-analytics__language-card'>
            <div className='developer-analytics__language-header'>
              <div className='developer-analytics__language-heading'>
                <h3>Technology distribution</h3>

                <p>Top languages by percentage of repository code bytes.</p>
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
              <div className='developer-analytics__chart'>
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
                    left: 8,
                  }}
                  barCategoryGap='25%'
                  responsive
                  tabIndex={-1}
                >
                  <CartesianGrid
                    stroke='var(--border, #E2E8F0)'
                    strokeDasharray='3 5'
                    vertical={false}
                  />

                  <XAxis
                    type='number'
                    domain={[0, 100]}
                    tickFormatter={(value) => `${value}%`}
                    tick={{
                      fill: '#64748B',
                      fontSize: 12,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    type='category'
                    dataKey='language'
                    tick={{
                      fill: '#64748B',
                      fontSize: 12,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip
                    formatter={(value) => [`${Number(value ?? 0)}%`]}
                    contentStyle={{
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text)',
                      border:
                        '1px solid color-mix(in srgb, var(--border) 60%, transparent)',
                      borderRadius: '1rem',
                    }}
                    cursor={{
                      fill: 'var(--bg-secondary)',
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
                    name={userA.login}
                    fill={colorA}
                    radius={[0, 4, 4, 0]}
                    maxBarSize={14}
                  />

                  <Bar
                    dataKey='userB'
                    name={userB.login}
                    fill={colorB}
                    radius={[0, 4, 4, 0]}
                    maxBarSize={14}
                  />

                  <RechartsDevtools />
                </BarChart>
              </div>
            ) : (
              <div className='developer-analytics__empty'>
                <Code2
                  size={28}
                  strokeWidth={1.8}
                  className='developer-analytics__empty--icon'
                  role='img'
                  aria-hidden='true'
                  focusable='false'
                />

                <p className='developer-analytics__empty--text'>
                  Language statistics are unavailable for these profiles.
                </p>
              </div>
            )}
          </article>
        </div>
      </div>
    </section>
  );
};

export default DeveloperAnalytics;
