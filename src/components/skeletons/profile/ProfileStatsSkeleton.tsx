import Skeleton from 'react-loading-skeleton';

import 'react-loading-skeleton/dist/skeleton.css';
import '../../../styles/components/skeletons/profile/ProfileStatsSkeleton.scss';

const statAccents = ['#A78BFA', '#60A5FA', '#34D399', '#FBBF24'];

type CustomAccentColor = React.CSSProperties & {
  '--accent-color': string;
};

const ProfileStatsSkeleton = () => {
  return (
    <section
      className='profile-stats-skeleton'
      aria-label='Loading profile statistics'
    >
      <div className='profile-stats-skeleton__container'>
        <div className='profile-stats-skeleton__grid'>
          {statAccents.map((accent, index) => (
            <article
              key={index}
              className='profile-stats-skeleton__card'
              style={
                {
                  '--accent-color': accent,
                } as CustomAccentColor
              }
            >
              <div className='profile-stats-skeleton__rail' aria-hidden='true'>
                <span className='profile-stats-skeleton__marker' />
              </div>

              <div className='profile-stats-skeleton__content'>
                <div className='profile-stats-skeleton__header'>
                  <div className='profile-stats-skeleton__icon'>
                    <Skeleton width={42} height={42} borderRadius={12} />
                  </div>

                  <Skeleton width={86} height={13} />
                </div>

                <Skeleton
                  width={index === 2 ? 64 : 52}
                  height={30}
                  className='profile-stats-skeleton__value'
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProfileStatsSkeleton;
