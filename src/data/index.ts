import AnalyticsIcon from '@/components/icons/AnalyticsIcon';
import BookmarkIcon from '@/components/icons/BookmarkIcon';
import GitHubLogoIcon from '@/components/icons/GitHubLogoIcon';

import { RepositoryType, SidebarNavLinkType, SortItemType } from '@/types';

export const sidebarLinks: SidebarNavLinkType[] = [
  {
    id: 'github',
    url: '',
    icon: GitHubLogoIcon,
    label: 'GitHub',
  },
  {
    id: 'analytics',
    url: '/analytics',
    icon: AnalyticsIcon,
    label: 'Analytics',
  },
  {
    id: 'saved',
    url: '/saved',
    icon: BookmarkIcon,
    label: 'Saved',
  },
];

export const SORT_ITEMS: SortItemType[] = [
  { id: 'stars', label: 'stars' },
  { id: 'forks', label: 'forks' },
  { id: 'updated', label: 'updated' },
  { id: 'name', label: 'name' },
  { id: 'quality', label: 'quality' },
];

export const REPOSITORIES: RepositoryType[] = [
  {
    id: 'albumz-api',
    title: 'albumz-api',
    desc: 'User password authentication and email verification using passport and passport-local.',
    language: 'JavaScript',
    stars: 2,
    fork: 0,
    status: 'public',
    size: 364,
  },
  {
    id: 'overlay-lab',
    title: 'overlay-lab',
    desc: 'Headless popup system with stack-based state, compound components, and built-in accessibility (focus trap, overlay, scroll lock)',
    language: 'TypeScript',
    stars: 1,
    fork: 0,
    status: 'public',
    size: 495,
  },
  {
    id: 'gitscope',
    title: 'gitscope',
    desc: 'A GitHub analytics dashboard for visualizing developer repository insights.',
    language: 'TypeScript',
    stars: 1,
    fork: 0,
    status: 'public',
    size: 570,
  },
  {
    id: 'ecommerce-store-client',
    title: 'ecommerce-store-client',
    desc: 'Odio maiores vel facilis molestias exercitationem reiciendis ad voluptatibus molestiae eligendi voluptate maxime expedita, asperiores est laboriosam aspernatur temporibus enim beatae odit.',
    language: 'TypeScript',
    stars: 1,
    fork: 0,
    status: 'public',
    size: 2030,
  },
  {
    id: 'burgers',
    title: 'burgers',
    desc: 'Et nesciunt, eaque est totam inventore illum laborum ullam deserunt cupiditate nisi eos reprehenderit dolores voluptatibus ab quo eveniet quis architecto dolor.',
    language: 'SCSS',
    stars: 1,
    fork: 0,
    status: 'public',
    size: 256,
  },
  {
    id: 'fusion-hub-server',
    title: 'fusion-hub-server',
    desc: 'Quia, consequuntur mollitia ipsam rem ullam eveniet officia impedit debitis. Provident magnam est aspernatur deleniti ipsum deserunt itaque nulla omnis earum quidem.',
    language: 'JavaScript',
    stars: 1,
    fork: 0,
    status: 'public',
    size: 703,
  },
  {
    id: 'fusion-hub-client',
    title: 'fusion-hub-client',
    desc: 'Iusto velit aperiam, odit minima perspiciatis eligendi illo perferendis earum expedita cum, inventore necessitatibus debitis? Doloremque eveniet reprehenderit, dolorem labore vitae quo.',
    language: 'TypeScript',
    stars: 1,
    fork: 0,
    status: 'public',
    size: 569,
  },
  {
    id: 'react-3d-animation',
    title: 'react-3d-animation',
    desc: 'Incidunt omnis officiis est voluptas saepe, voluptate, provident molestiae quam iusto odit quo nam, rerum molestias. Non distinctio atque debitis incidunt doloribus.',
    language: 'TypeScript',
    stars: 1,
    fork: 0,
    status: 'public',
    size: 1300,
  },
];
