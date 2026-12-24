import Skeleton from 'react-loading-skeleton';
import '../../../styles/components/skeletons/profile/DevelopmentFocusSkeleton.scss';

const DevelopmentFocusSkeleton = () => {
  return (
    <section className='development-focus-skeleton'>
      <div className='development-focus-skeleton__container'>
        <header className='development-focus-skeleton__header'>
          <div className='development-focus-skeleton__heading'>
            <Skeleton width={42} height={42} borderRadius={11} />

            <div className='development-focus-skeleton__heading-text'>
              <Skeleton width={145} height={17} />

              <Skeleton width={225} height={12} />
            </div>
          </div>

          <Skeleton width={112} height={29} borderRadius={8} />
        </header>

        <div className='development-focus-skeleton__content'>
          <div className='development-focus-skeleton__section'>
            <div className='development-focus-skeleton__section-heading'>
              <div>
                <Skeleton width={130} height={15} />

                <Skeleton width={205} height={12} />
              </div>

              <Skeleton width={34} height={34} borderRadius={10} />
            </div>

            <Skeleton
              height={9}
              borderRadius={20}
              className='development-focus-skeleton__distribution'
            />

            <div className='development-focus-skeleton__language-list'>
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className='development-focus-skeleton__language-item'
                >
                  <div className='development-focus-skeleton__language-info'>
                    <div>
                      <Skeleton circle width={12} height={12} />

                      <Skeleton width={90 + index * 8} height={12} />
                    </div>

                    <Skeleton
                      width={25}
                      height={21}
                      borderRadius={6}
                      className='development-focus-skeleton__language-count'
                    />
                  </div>

                  <div className='development-focus-skeleton__language-metrics'>
                    <Skeleton
                      height={5}
                      borderRadius={10}
                      className='development-focus-skeleton__progress'
                    />

                    <Skeleton width={28} height={11} />
                  </div>
                </div>
              ))}
            </div>

            <div className='development-focus-skeleton__top-language'>
              <Skeleton width={34} height={34} borderRadius={9} />

              <div>
                <Skeleton width={160} height={11} />

                <Skeleton width={90} height={13} />
              </div>
            </div>
          </div>

          <div className='development-focus-skeleton__topics'>
            <div className='development-focus-skeleton__section-heading'>
              <div>
                <Skeleton width={125} height={15} />

                <Skeleton width={190} height={12} />
              </div>

              <Skeleton width={34} height={34} borderRadius={10} />
            </div>

            <div className='development-focus-skeleton__topic-summary'>
              <Skeleton width={38} height={30} />

              <Skeleton width={95} height={12} />
            </div>

            <div className='development-focus-skeleton__topic-list'>
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className='development-focus-skeleton__topic-item'
                >
                  <Skeleton width={65 + (index % 3) * 15} height={12} />

                  <Skeleton width={18} height={11} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevelopmentFocusSkeleton;
