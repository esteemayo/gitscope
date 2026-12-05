import clsx from 'clsx';
import { Code2, FolderGit2, GitFork, Star, Users2 } from 'lucide-react';

import MetricComparison from './MetricComparison';
import SectionHeader from '@/components/ui/SectionHeader';

import { getAvatarColor } from '@/utils/avatarColors';
import { DeveloperAnalyticsProps } from '@/types/compare/analytics/developer.analytics.type';

import '../../../styles/components/compare/analytics/DeveloperAnalytics.scss';

type CustomCSSPropertiesA = React.CSSProperties & {
  '--accent-color-one': string;
};

type CustomCSSPropertiesB = React.CSSProperties & {
  '--accent-color-two': string;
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

  return (
    <section className={clsx('developer-analytics', className)} style={style}>
      <div className='developer-analytics__container'>
        <SectionHeader
          icon={Code2}
          title='Developer analytics'
          description='Compare repository performance, community reach, and technology choices.'
        />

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
              size={16}
              strokeWidth={1.8}
              role='img'
              aria-hidden='true'
              focusable='false'
            />
          </div>

          <div className='developer-analytics__chart'>Chart</div>

          <div className='developer-analytics__empty'>
            <Code2
              size={16}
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
        </article>
      </div>
    </section>
  );
};

export default DeveloperAnalytics;
