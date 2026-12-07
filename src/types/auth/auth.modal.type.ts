import { type LucideIcon } from 'lucide-react';

export interface AuthModalProps {
  title: string;
  description: string;
  features?: string[];
  icon?: LucideIcon | React.ComponentType;
  onBack?(): void;
}
