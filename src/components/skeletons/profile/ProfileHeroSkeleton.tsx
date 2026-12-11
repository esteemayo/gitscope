import Skeleton from 'react-loading-skeleton';

import 'react-loading-skeleton/dist/skeleton.css';
import '../../../styles/components/skeletons/profile/ProfileHeroSkeleton.scss';

const ProfileHeroSkeleton = () => {
  return (
    <section
      className='profile-hero-skeleton'
      aria-label='Loading profile'
      aria-busy='true'
    >
      <div className='profile-hero-skeleton__banner'>
        <div className='profile-hero-skeleton__container'>
          <div className='profile-hero-skeleton__decoration' aria-hidden='true'>
            <span className='profile-hero-skeleton__orb profile-hero-skeleton__orb--one' />

            <span className='profile-hero-skeleton__orb profile-hero-skeleton__orb--two' />

            <span className='profile-hero-skeleton__orb profile-hero-skeleton__orb--three' />

            <span className='profile-hero-skeleton__grid' />
          </div>

          <div className='profile-hero-skeleton__content'>
            <div className='profile-hero-skeleton__avatar'>
              <Skeleton circle width='100%' height='100%' />
            </div>

            <div className='profile-hero-skeleton__identity'>
              <Skeleton width={220} height={34} borderRadius={8} />

              <Skeleton width={110} height={16} borderRadius={6} />

              <div className='profile-hero-skeleton__bio'>
                <Skeleton
                  width='min(420px, 98vw)'
                  height={16}
                  borderRadius={6}
                />
              </div>

              <div className='profile-hero-skeleton__membership'>
                <Skeleton width={18} height={18} borderRadius={4} />

                <Skeleton width={150} height={15} borderRadius={6} />
              </div>
            </div>
          </div>

          <div className='profile-hero-skeleton__github'>
            <Skeleton width={190} height={42} borderRadius={999} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileHeroSkeleton;
