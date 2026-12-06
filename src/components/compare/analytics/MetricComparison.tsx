import clsx from 'clsx';

import { formatNumber } from '@/utils/formatNumber';
import { MetricComparisonProps } from '@/types/compare/analytics/metric.comparison.type';

import '../../../styles/components/compare/analytics/MetricComparison.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color': string;
  '--developer-a-accent': string;
  '--developer-b-accent': string;
};

const MetricComparison = ({
  label,
  valueA,
  valueB,
  colorA,
  colorB,
  icon: Icon,
  accentColor,
  className = '',
  style,
}: MetricComparisonProps) => {
  const maxValue = Math.max(valueA, valueB, 1);

  const widthA = (valueA / maxValue) * 100;
  const widthB = (valueB / maxValue) * 100;

  return (
    <article
      className={clsx('metric-comparison', className)}
      style={
        {
          '--accent-color': accentColor,
          '--developer-a-accent': colorA,
          '--developer-b-accent': colorB,
          ...style,
        } as CustomCSSProperties
      }
    >
      <div className='metric-comparison__header'>
        <div className='metric-comparison__label'>
          <div className='metric-comparison__icon'>
            <Icon
              size={18}
              strokeWidth={1.8}
              role='img'
              aria-hidden='true'
              focusable='false'
            />
          </div>

          <span>{label}</span>
        </div>
      </div>

      <div className='metric-comparison__values'>
        <span>{formatNumber(valueA)}</span>

        <span>{formatNumber(valueB)}</span>
      </div>

      <div className='metric-comparison__bars'>
        <div className='metric-comparison__track'>
          <span
            className='metric-comparison__fill metric-comparison__fill--a'
            style={{ width: `${widthA}%` }}
          />
        </div>

        <div className='metric-comparison__track'>
          <span
            className='metric-comparison__fill metric-comparison__fill--b'
            style={{ width: `${widthB}%` }}
          />
        </div>
      </div>
    </article>
  );
};

export default MetricComparison;
