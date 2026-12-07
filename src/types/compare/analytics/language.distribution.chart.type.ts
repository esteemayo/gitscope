export interface LanguageDistributionChartProps {
  userA: string;
  userB: string;
  colorA: string;
  colorB: string;
  languageBytesA: Record<string, number>;
  languageBytesB: Record<string, number>;
  className?: string;
  style?: React.CSSProperties;
}
