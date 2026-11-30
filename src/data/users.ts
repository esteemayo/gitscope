import { GitHubUserPreview } from '@/types/compare';

export const userProfileA: GitHubUserPreview = {
  name: 'The Octocat',
  login: 'octocat',
  avatar_url: 'https://github.com/octocat.png',
  location: 'San Francisco',
  company: 'SwiftPay',
  html_url: 'https://github.com/octocat',
  followers: 1200,
  following: 180,
  public_repos: 3000,
  created_at: '2011-01-25T18:44:36Z',
};

export const userProfileB: GitHubUserPreview = {
  name: 'Brad Traversy',
  login: 'bradtraversy',
  avatar_url: 'https://github.com/bradtraversy.png',
  location: 'Boston, MA',
  company: 'Apple Inc.',
  html_url: 'https://github.com/bradtraversy',
  followers: 28000,
  following: 400,
  public_repos: 160,
  created_at: '2010-05-29T15:34:58Z',
};
