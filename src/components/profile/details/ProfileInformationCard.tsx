import { ProfileInformationCardProps } from '@/types/profile/details/profile.information.card.type';
import '../../../styles/components/profile/details/ProfileInformationCard.scss';

const ProfileInformationCard = ({
  icon: Icon,
  label,
  value,
}: ProfileInformationCardProps) => {
  return (
    <article className='profile-meta-card' aria-label={`${label}: ${value}`}>
      <div className='profile-meta-card__icon'>
        <Icon
          size={20}
          strokeWidth={1.8}
          role='img'
          aria-hidden='true'
          focusable='false'
        />
      </div>

      <div className='profile-meta-card__content'>
        <span className='profile-meta-card__content--label'>{label}</span>

        <strong className='profile-meta-card__content--value'>{value}</strong>
      </div>
    </article>
  );
};

export default ProfileInformationCard;
