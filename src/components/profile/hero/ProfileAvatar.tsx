import clsx from 'clsx';

import UserAvatar from '@/components/ui/UserAvatar';
import { ProfileAvatarProps } from '@/types/profile/hero/profile.avatar.type';

import '../../../styles/components/profile/hero/ProfileAvatar.scss';

const ProfileAvatar = ({
  imgSrc,
  displayName,
  className = '',
  style,
}: ProfileAvatarProps) => {
  return (
    <div className={clsx('profile-avatar', className)} style={style}>
      <UserAvatar
        src={imgSrc}
        name={displayName}
        size={120}
        alt={`${displayName}'s profile picture`}
        fallback='icon'
      />
    </div>
  );
};

export default ProfileAvatar;
