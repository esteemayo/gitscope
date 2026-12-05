import clsx from 'clsx';
import { ExternalLink } from 'lucide-react';

import TopRepository from './TopRepository';

import { getAvatarColor } from '@/utils/avatarColors';
import { DeveloperRepositoriesProps } from '@/types/compare/profiles/developer.repositories.type';

import '../../../styles/components/compare/profiles/DeveloperRepositories.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color': string;
};

const DeveloperRepositories = ({
  user,
  repositories,
  className,
  style,
}: DeveloperRepositoriesProps) => {
  const displayName = user.name || user.login;
  const accentColor = getAvatarColor(displayName);

  const topRepositories = repositories
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 3);

  return (
    <div
      className={clsx('developer-repositories', className)}
      style={
        {
          '--accent-color': accentColor,
          ...style,
        } as CustomCSSProperties
      }
    >
      <div className='developer-repositories__heading'>
        <span>Top repositories</span>

        <span>Top {Math.max(0, topRepositories.length)} by stars</span>
      </div>

      <div className='developer-repositories__list'>
        {topRepositories.length > 0 ? (
          topRepositories.map((repository) => (
            <TopRepository key={repository.id} {...repository} />
          ))
        ) : (
          <p className='developer-repositories__empty'>
            No public repositories found.
          </p>
        )}
      </div>

      <div className='developer-repositories__more'>
        <a
          href={`${user.html_url}?tab=repositories`}
          target='_blank'
          rel='noopener noreferrer'
          className='developer-repositories__more--link'
        >
          <span>View all repositories</span>

          <ExternalLink
            size={14}
            strokeWidth={1.8}
            role='img'
            aria-hidden='true'
            focusable='false'
          />
        </a>
      </div>
    </div>
  );
};

export default DeveloperRepositories;
