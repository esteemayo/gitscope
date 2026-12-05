import { type LucideIcon } from 'lucide-react';

export interface MetricComparisonProps {
  label: string;
  valueA: number;
  valueB: number;
  colorA: string;
  colorB: string;
  icon: LucideIcon | React.ComponentType;
  accentColor: string;
  className?: string;
  style?: React.CSSProperties;
}
