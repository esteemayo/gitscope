import clsx from 'clsx';
import { ExternalLink } from 'lucide-react';

import TopRepository from './TopRepository';
import { DeveloperRepositoriesProps } from '@/types/compare/profiles/developer.repositories.type';

import '../../../styles/components/compare/profiles/DeveloperRepositories.scss';

const DeveloperRepositories = ({
  user,
  repositories,
  className,
  style,
}: DeveloperRepositoriesProps) => {
  const topRepositories = repositories
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 3);

  return (
    <div className={clsx('developer-repositories', className)} style={style}>
      <div className='developer-repositories__heading'>
        <span>Top repositories</span>

        <span>Top 3 by stars</span>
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

      <a
        href={`${user.html_url}?tab=repositories`}
        target='_blank'
        rel='noopener noreferrer'
        className='developer-repositories__more'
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
  );
};

export default DeveloperRepositories;
