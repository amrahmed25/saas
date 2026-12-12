import type { PaymentStatus } from '@/types/finance';
import { PAYMENT_STATUS_LABELS } from '@/utils/formatters';

interface StatusChipProps {
  tone: PaymentStatus;
  label?: string;
}

export function StatusChip({ tone, label }: StatusChipProps) {
  return (
    <span className={`status-chip c-${tone}`}>
      <i aria-hidden="true" />
      {label ?? PAYMENT_STATUS_LABELS[tone]}
    </span>
  );
}
