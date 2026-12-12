import { StatusChip } from '@/components/common/StatusChip';
import type { PaymentStatus, StudentFinanceRecord } from '@/types/finance';
import {
  formatArabicNumber,
  PAYMENT_STATUS_DONUT_COLORS,
  PAYMENT_STATUS_LABELS,
} from '@/utils/formatters';

interface PaymentStatusDonutProps {
  students: StudentFinanceRecord[];
  activeStatusFilter?: PaymentStatus | '';
  onSelectStatus?: (status: PaymentStatus) => void;
}

const STATUS_KEYS = Object.keys(PAYMENT_STATUS_LABELS) as PaymentStatus[];

export function PaymentStatusDonut({
  students,
  activeStatusFilter,
  onSelectStatus,
}: PaymentStatusDonutProps) {
  const total = students.length || 1;
  const counts = STATUS_KEYS.map((key) => students.filter((s) => s.paymentStatus === key).length);

  let accumulated = 0;
  const gradientStops = STATUS_KEYS.map((key, idx) => {
    const startPct = (accumulated / total) * 100;
    accumulated += counts[idx];
    const endPct = (accumulated / total) * 100;
    return `${PAYMENT_STATUS_DONUT_COLORS[key]} ${startPct}% ${endPct}%`;
  }).join(', ');

  return (
    <div className="dz-card">
      <div className="card-head">
        <div>
          <h3>حالة المدفوعات</h3>
          <p>توزيع الطلاب حسب الحالة</p>
        </div>
      </div>

      <div className="donut-wrap">
        <div
          className="donut-ring"
          style={{ background: `conic-gradient(${gradientStops})` }}
          role="img"
          aria-label={`توزيع حالة المدفوعات لـ ${formatArabicNumber(students.length)} طالبًا`}
        >
          <div className="donut-inner">
            <span>
              <b>{formatArabicNumber(students.length)}</b>
              طالبًا
            </span>
          </div>
        </div>

        <div className="donut-legend">
          {STATUS_KEYS.map((key, idx) => {
            const isSelected = activeStatusFilter === key;
            return (
              <button
                key={key}
                type="button"
                className="donut-legend-row"
                onClick={() => onSelectStatus?.(key)}
                style={{
                  background: isSelected ? 'var(--soft)' : 'transparent',
                  border: 0,
                  padding: '3px 6px',
                  borderRadius: 8,
                  width: '100%',
                }}
                title="تصفية حسب هذه الحالة"
              >
                <StatusChip tone={key} />
                <b>{formatArabicNumber(counts[idx])}</b>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
