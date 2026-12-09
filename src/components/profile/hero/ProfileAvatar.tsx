import UserAvatar from '@/components/ui/UserAvatar';
import { GitHubProfile } from '@/types/dashboard';

import '../../../styles/components/profile/hero/ProfileAvatar.scss';

interface ProfileAvatarProps {
  profile: GitHubProfile;
  displayName: string;
}

const ProfileAvatar = ({ profile, displayName }: ProfileAvatarProps) => {
  return (
    <div className='profile-avatar'>
      <UserAvatar
        src={profile.avatar_url}
        name={displayName}
        size={120}
        alt={`${displayName}'s profile picture`}
        fallback='icon'
      />
    </div>
  );
};

export default ProfileAvatar;
