export function formatNumber(value: number | string): string {
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return String(value);
    return value.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 2 });
  }

  const match = value.trim().match(/^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/);
  if (!match || (!match[2] && !match[3])) return value;

  const exponent = Number(match[4] || 0);
  if (!Number.isSafeInteger(exponent) || Math.abs(exponent) > 1000) return value;

  const digits = `${match[2]}${match[3] || ''}`;
  const decimalPosition = match[2].length + exponent;
  const integerPart = decimalPosition <= 0
    ? '0'
    : decimalPosition >= digits.length
    ? `${digits}${'0'.repeat(decimalPosition - digits.length)}`
    : digits.slice(0, decimalPosition);
  const fractionalPart = decimalPosition <= 0
    ? `${'0'.repeat(-decimalPosition)}${digits}`
    : decimalPosition >= digits.length
    ? ''
    : digits.slice(decimalPosition);

  let integer = BigInt(integerPart.replace(/^0+(?=\d)/, '') || '0');
  let hundredths = Number(fractionalPart.slice(0, 2).padEnd(2, '0'));
  if (fractionalPart.length > 2 && fractionalPart[2] >= '5') hundredths++;
  if (hundredths === 100) {
    integer++;
    hundredths = 0;
  }

  const fraction = String(hundredths).padStart(2, '0').replace(/0+$/, '');
  const sign = match[1] === '-' && (integer !== 0n || hundredths !== 0) ? '-' : '';
  return `${sign}${integer}${fraction ? `.${fraction}` : ''}`;
}
