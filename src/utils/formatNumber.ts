export const formatNumber = (value: number): string => {
  if (Number.isNaN(value)) {
    return '0';
  }

  const NUMBER_FORMATTER = new Intl.NumberFormat('en', {
    notation: value > 10_000 ? 'compact' : 'standard',
    maximumFractionDigits: 1,
  });

  return NUMBER_FORMATTER.format(value);
};
