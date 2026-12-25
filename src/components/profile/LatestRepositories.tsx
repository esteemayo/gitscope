'use client';

import { motion } from 'framer-motion';
import { ArrowDown, ArrowUp } from 'lucide-react';

import EmptyState from '../ui/EmptyState';

import ProfileHeading from './ProfileHeading';
import RepositoryCard from './RepositoryCard';

import { usePaginationSlice } from '@/hooks/usePaginationSlice';
import { LatestRepositoriesProps } from '@/types/profile/latest.prepositories.type';

import '../../styles/components/profile/LatestRepositories.scss';

const containerVariant = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemsVariant = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
};

const LatestRepositories = ({ repositories }: LatestRepositoriesProps) => {
  const { canExpand, isExpanded, showLess, showMore, visibleItems } =
    usePaginationSlice(repositories, {
      step: 6,
      initialCount: 6,
    });

  const totalRepositories = (repositories ?? []).length ?? 0;
  const visibleCount = visibleItems.length;
  const remainingCount = totalRepositories - visibleCount;

  return (
    <div className='latest-repositories' aria-labelledby='latest-repos-title'>
      <div className='latest-repositories__container'>
        <header className='latest-repositories__header'>
          <div className='latest-repositories__heading'>
            <ProfileHeading
              id='latest-repos-title'
              title='Latest repositories'
              description='Your recently updated projects.'
            />

            <span className='latest-repositories__count'>
              {totalRepositories}

              <span>
                {totalRepositories === 1 ? 'repository' : 'repositories'}
              </span>
            </span>
          </div>

          <div className='latest-repositories__overview' aria-live='polite'>
            <span>
              Showing {visibleCount} of {totalRepositories}
            </span>
          </div>
        </header>

        {totalRepositories === 0 ? (
          <EmptyState
            title='No repositories found.'
            description="You've not created any repository."
          />
        ) : (
          <>
            <motion.ul
              layout
              variants={containerVariant}
              initial='initial'
              animate='animate'
              className='latest-repositories__grid'
            >
              {visibleItems.map((repository) => (
                <motion.li
                  key={repository.id}
                  layout
                  variants={itemsVariant}
                  transition={{ duration: 0.35 }}
                  className='latest-repositories__grid--item'
                >
                  <RepositoryCard {...repository} />
                </motion.li>
              ))}
            </motion.ul>

            {canExpand && (
              <div className='latest-repositories__action'>
                <button
                  type='button'
                  onClick={isExpanded ? showLess : showMore}
                  className='latest-repositories__action--btn'
                  aria-expanded={isExpanded}
                  aria-controls='latest-repositories-list'
                >
                  <span>
                    {isExpanded ? 'Show fewer' : 'Show more repositories'}
                  </span>

                  <span className='latest-repositories__action--meta'>
                    {isExpanded
                      ? 'Collapse list'
                      : `${remainingCount} remaining`}
                  </span>

                  {isExpanded ? (
                    <ArrowUp
                      size={16}
                      strokeWidth={1.8}
                      role='img'
                      aria-hidden='true'
                      focusable='false'
                    />
                  ) : (
                    <ArrowDown
                      size={16}
                      strokeWidth={1.8}
                      role='img'
                      aria-hidden='true'
                      focusable='false'
                    />
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default LatestRepositories;
