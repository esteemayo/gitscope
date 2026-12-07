import {
  NameType,
  ValueType,
} from 'recharts/types/component/DefaultTooltipContent';

export interface LanguageChartTooltipProps {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: ValueType;
    color?: string;
    dataKey?: string | null;
  }>;
  label?: NameType;
}
