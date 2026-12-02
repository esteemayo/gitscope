import { GitHubUserPreview } from '@/types/compare';

export const userProfileA: GitHubUserPreview = {
  id: 100001,
  login: 'octocat',
  name: 'The Octocat',
  avatar_url: 'https://github.com/octocat.png',
  bio: 'A developer exploring open source, building tools, and sharing ideas.',
  location: 'San Francisco',
  company: '@github',
  html_url: 'https://github.com/octocat',
  followers: 1200,
  following: 180,
  public_repos: 42,
  created_at: '2011-01-25T18:44:36Z',
};

export const userProfileB: GitHubUserPreview = {
  id: 100002,
  login: 'bradtraversy',
  name: 'Brad Traversy',
  avatar_url: 'https://github.com/bradtraversy.png',
  bio: 'Web developer and educator.',
  location: 'Boston, MA',
  company: 'Apple Inc.',
  html_url: 'https://github.com/bradtraversy',
  followers: 28000,
  following: 400,
  public_repos: 160,
  created_at: '2010-05-29T15:34:58Z',
};
