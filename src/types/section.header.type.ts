import { type LucideIcon } from 'lucide-react';

export interface SectionHeaderProps {
  title: string;
  size?: 'sm' | 'lg';
  description?: string;
  icon?: LucideIcon | React.ComponentType;
}
