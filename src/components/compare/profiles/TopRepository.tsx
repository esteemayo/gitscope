import clsx from 'clsx';
import { ExternalLink, GitFork, Star } from 'lucide-react';

import { getLanguageColor } from '@/utils/getLanguageColor';
import { formatNumber } from '@/utils/formatNumber';
import { TopRepositoryProps } from '@/types/compare/profiles/top.repository.type';

import '../../../styles/components/compare/profiles/TopRepository.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--language-accent': string;
};

const TopRepository = ({
  name,
  description,
  language,
  stargazers_count,
  forks_count,
  className,
  style,
}: TopRepositoryProps) => {
  const languageAccent = getLanguageColor(language);

  return (
    <a
      target='_blank'
      rel='noopener noreferrer'
      className={clsx('top-repository', className)}
      style={style}
    >
      <div className='top-repository__header'>
        <h4 className='top-repository__header--title'>{name}</h4>

        <ExternalLink
          size={14}
          strokeWidth={1.8}
          role='img'
          aria-hidden='true'
          focusable='false'
        />
      </div>

      {description && (
        <p className='top-repository__description'>{description}</p>
      )}

      <div className='top-repository__meta'>
        {language && (
          <span
            className='top-repository__meta--language'
            style={
              {
                '--language-accent': languageAccent,
              } as CustomCSSProperties
            }
          >
            {language}
          </span>
        )}

        <span className='top-repository__meta--stars'>
          <Star
            size={14}
            strokeWidth={1.8}
            role='img'
            aria-hidden='true'
            focusable='false'
          />

          {formatNumber(stargazers_count)}
        </span>

        <span className='top-repository__meta--forks'>
          <GitFork
            size={14}
            strokeWidth={1.8}
            role='img'
            aria-hidden='true'
            focusable='false'
          />

          {formatNumber(forks_count)}
        </span>
      </div>
    </a>
  );
};

export default TopRepository;
