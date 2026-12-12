import { Building2, CalendarDays, Globe, Mail, MapPin } from 'lucide-react';

import ProfileHeading from '../ProfileHeading';
import ProfileInformationCard from './ProfileInformationCard';

import { ProfileInformationItem } from '@/types/profile/details';
import { ProfileInformationProps } from '@/types/profile/details/profile.information.type';

import '../../../styles/components/profile/details/ProfileInformation.scss';

const ProfileInformation = ({ profile }: ProfileInformationProps) => {
  const information: ProfileInformationItem[] = [
    {
      id: 'location',
      label: 'Location',
      value: profile.location ?? 'Not specified',
      icon: MapPin,
      accentColor: '#',
    },
    {
      id: 'company',
      label: 'Company',
      value: profile.company ?? 'Independent',
      icon: Building2,
      accentColor: '#',
    },
    {
      id: 'website',
      label: 'Website',
      value: profile.blog,
      icon: Globe,
      href: profile.blog
        ? /^https:\/\//i.test(profile.blog)
          ? profile.blog
          : `https://${profile.blog}`
        : undefined,
      accentColor: '#',
    },
    {
      id: 'email',
      label: 'Email',
      value: profile.email,
      icon: Mail,
      href: profile.email ? `mailto:${profile.email}` : undefined,
      accentColor: '#',
    },
    {
      id: 'joined-github',
      label: 'Joined GitHub',
      value: profile.created_at,
      icon: CalendarDays,
      accentColor: '#',
    },
  ];

  return (
    <div
      className='profile-information'
      aria-labelledby='profile-information-title'
    >
      <div className='profile-information__container'>
        <ProfileHeading
          id='profile-information-title'
          title='Profile information'
          description='Personal information about you.'
        />

        <div className='profile-information__grid'>
          {information.map((item) => (
            <ProfileInformationCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileInformation;
