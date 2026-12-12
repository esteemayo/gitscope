import LocalTime from './LocalTime';
import ProfileInformation from './ProfileInformation';

import CurrentTimeSkeleton from '../../skeletons/profile/CurrentTimeSkeleton';
import ProfileMetaSkeleton from '../../skeletons/profile/ProfileMetaSkeleton';

import { ProfileDetailsProps } from '@/types/profile/details/profile.details.type';
import '../../../styles/components/profile/details/ProfileDetails.scss';

const ProfileDetails = ({ profile, isLoading }: ProfileDetailsProps) => {
  return (
    <section className='profile-details'>
      <div className='profile-details__grid'>
        {isLoading ? (
          <ProfileMetaSkeleton />
        ) : (
          <ProfileInformation profile={profile} />
        )}

        {isLoading ? (
          <CurrentTimeSkeleton />
        ) : (
          <LocalTime location={profile.location} />
        )}
      </div>
    </section>
  );
};

export default ProfileDetails;
