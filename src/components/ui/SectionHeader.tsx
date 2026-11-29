import { SectionHeaderProps } from '@/types/section.header.type';
import '../../styles/components/SectionHeader.scss';

const SectionHeader = ({
  size = 'sm',
  title,
  description,
  icon: Icon,
}: SectionHeaderProps) => {
  return (
    <header className={`section-header section-header--${size}`}>
      {Icon && (
        <div className='section-header__icon' aria-hidden='true'>
          <Icon
            size={20}
            strokeWidth={1.8}
            role='img'
            aria-hidden='true'
            focusable='false'
          />
        </div>
      )}

      <div className='section-header__content'>
        <h2 className='section-header__title'>{title}</h2>

        {description && (
          <p className='section-header__description'>{description}</p>
        )}
      </div>
    </header>
  );
};

export default SectionHeader;
