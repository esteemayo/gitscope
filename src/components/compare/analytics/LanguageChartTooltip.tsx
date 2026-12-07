import { LanguageChartTooltipProps } from '@/types/compare/analytics/language.chart.tooltip.type';
import '../../../styles/components/compare/analytics/LanguageChartTooltip.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color': string;
};

const LanguageChartTooltip = ({
  active,
  payload,
  label,
}: LanguageChartTooltipProps) => {
  if (!active || !payload?.length) return null;

  return (
    <div className='language-chart-tooltip'>
      <h4 className='language-chart-tooltip__title'>{label}</h4>

      <div className='language-chart-tooltip__content'>
        {payload.map((item) => {
          const { name, color, value, dataKey } = item;

          return (
            <div key={dataKey} className='language-chart-tooltip__item'>
              <span
                className='language-chart-tooltip__item--indicator'
                style={
                  {
                    '--accent-color': color,
                  } as CustomCSSProperties
                }
              />

              <span className='language-chart-tooltip__item--name'>{name}</span>

              <span className='language-chart-tooltip__item--value'>
                {Number(value ?? 0).toFixed(1)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LanguageChartTooltip;
