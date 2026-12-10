import clsx from 'clsx';
import { ExternalLink } from 'lucide-react';

import GitHubLogoIcon from '@/components/icons/GitHubLogoIcon';
import { ProfileActionsProps } from '@/types/profile/hero/profile.actions.type';

import '../../../styles/components/profile/hero/ProfileActions.scss';

const ProfileActions = ({
  login,
  html_url,
  className = '',
  style,
}: ProfileActionsProps) => {
  return (
    <a
      href={html_url}
      target='_blank'
      rel='noopener noreferrer'
      className={clsx('profile-actions', className)}
      style={style}
      aria-label={`View ${login}'s GitHub profile`}
    >
      <GitHubLogoIcon />

      <span>View GitHub Profile</span>

      <ExternalLink
        size={14}
        strokeWidth={1.8}
        role='img'
        aria-hidden='true'
        focusable='false'
      />
    </a>
  );
};

export default ProfileActions;
