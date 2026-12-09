import { ExternalLink } from 'lucide-react';

import GitHubLogoIcon from '@/components/icons/GitHubLogoIcon';

import { GitHubProfile } from '@/types/dashboard';
import '../../../styles/components/profile/hero/ProfileActions.scss';

interface ProfileActionsProps {
  profile: GitHubProfile;
}

const ProfileActions = ({ profile }: ProfileActionsProps) => {
  return (
    <a
      href={profile.html_url}
      target='_blank'
      rel='noopener noreferrer'
      className='profile-actions'
      aria-label={`View ${profile.login}'s GitHub profile`}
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
