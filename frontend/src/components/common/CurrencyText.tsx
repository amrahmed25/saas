import { formatArabicNumber } from '@/utils/formatters';

interface CurrencyTextProps {
  amount: number;
  className?: string;
}

export function CurrencyText({ amount, className }: CurrencyTextProps) {
  return (
    <span className={className}>
      {formatArabicNumber(amount)} <small>ج.م</small>
    </span>
  );
}
