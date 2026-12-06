'use client';

import { useEffect, useState } from 'react';

import Loader from '../ui/Loader';

import ComparisonPreview from './ComparisonPreview';
import CompareHero from './CompareHero';
import CompareProfiles from './profiles/CompareProfiles';
import DeveloperAnalytics from './analytics/DeveloperAnalytics';
import CompareInsights from './CompareInsights';

import { MOCK_REPOS_A, MOCK_REPOS_B } from '@/data/compare/repository.data';
import { userProfileA, userProfileB } from '@/data/users';
import { buildCompareInsights } from '@/data/compare/build-compare-insights.data';

import { GitHubUserPreview } from '@/types/compare';
import '../../styles/components/compare/CompareUsers.scss';
import CompareOverview from './overview/CompareOverview';

const loadingStates = [
  'Fetching GitHub profiles...',
  'Analyzing repositories...',
  'Comparing contribution patterns...',
  'Generating insights...',
];

const CompareUsers = () => {
  const [isLoading, setIsLoading] = useState(false);

  const [userA, setUserA] = useState('');
  const [userB, setUserB] = useState('');

  const [profileA, setProfileA] = useState<GitHubUserPreview>(userProfileA);
  const [profileB, setProfileB] = useState<GitHubUserPreview>(userProfileB);

  const [showLoader, setShowLoader] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);

  const insights = buildCompareInsights({
    starsA: 200,
    starsB: 300,
    reposA: profileA.public_repos,
    reposB: profileB.public_repos,
    forksA: 50,
    forksB: 30,
    languagesA: ['TypeScript', 'HTML', 'SCSS', 'JavaScript'],
    languagesB: ['TypeScript', 'JavaScript', 'C', 'PHP'],
    createdAtA: profileA.created_at,
    createdAtB: profileB.created_at,
  });

  const handleSwapUsers = () => {
    setUserA((prevA) => {
      setUserB(prevA);
      return userB;
    });
  };

  const handlePreset = (userAValue: string, userBValue: string) => {
    setUserA(userAValue);
    setUserB(userBValue);
  };

  const handleReset = () => {
    setUserA('');
    setUserB('');
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsLoading(true);

    setTimeout(() => {
      setUserA('');
      setUserB('');

      setMessageIndex(0);
      setIsLoading(false);
    }, 5000);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isLoading) {
      timer = setTimeout(() => {
        setShowLoader(true);
      }, 250);
    } else {
      timer = setTimeout(() => {
        setShowLoader(false);
      }, 0);
    }

    return () => clearTimeout(timer);
  }, [isLoading]);

  useEffect(() => {
    if (!showLoader) return;

    const interval = setInterval(() => {
      setMessageIndex((prev) => {
        return (prev + 1) % loadingStates.length;
      });
    }, 1800);

    return () => clearInterval(interval);
  }, [showLoader]);

  return (
    <>
      <Loader
        isVisible={showLoader}
        text={loadingStates[messageIndex]}
        variant='fullscreen'
      />

      <div className='compare-users'>
        <div className='compare-users__container'>
          <CompareHero
            userA={userA}
            userB={userB}
            isLoading={isLoading}
            profileA={profileA}
            profileB={profileB}
            onChangeUserA={setUserA}
            onChangeUserB={setUserB}
            onSwap={handleSwapUsers}
            onReset={handleReset}
            onPreset={handlePreset}
            onSubmit={handleSubmit}
          />

          <ComparisonPreview userA={profileA} userB={profileB} />

          <CompareOverview
            userA={profileA}
            userB={profileB}
            repositoriesA={MOCK_REPOS_A}
            repositoriesB={MOCK_REPOS_B}
          />

          <CompareInsights
            userA={profileA}
            userB={profileB}
            insights={insights}
          />

          <DeveloperAnalytics
            userA={profileA}
            userB={profileB}
            repositoriesA={MOCK_REPOS_A}
            repositoriesB={MOCK_REPOS_B}
            languageBytesA={{
              TypeScript: 58642,
              JavaScript: 32000,
              CSS: 13607,
              HTML: 8500,
            }}
            languageBytesB={{
              JavaScript: 45000,
              Python: 38000,
              TypeScript: 25000,
              HTML: 12000,
            }}
          />

          <CompareProfiles
            userA={profileA}
            userB={profileB}
            repositoriesA={MOCK_REPOS_A}
            repositoriesB={MOCK_REPOS_B}
            contributionsA={100}
            contributionsB={120}
          />
        </div>
      </div>
    </>
  );
};

export default CompareUsers;
