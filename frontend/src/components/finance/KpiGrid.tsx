import { AlertCircle, Calendar, ClipboardCheck, TrendingUp, BarChart3, Wallet } from 'lucide-react';
import { CurrencyText } from '@/components/common/CurrencyText';
import type { FinanceSummaryMetrics, StudentFinanceRecord } from '@/types/finance';
import { formatArabicNumber } from '@/utils/formatters';

interface KpiGridProps {
  students: StudentFinanceRecord[];
  summary: FinanceSummaryMetrics;
}

export function KpiGrid({ students, summary }: KpiGridProps) {
  const outstanding = students.reduce((total, s) => total + (s.dueAmount - s.paidAmount), 0);
  const collected = Math.max(0, summary.monthlyRevenue - outstanding);
  const collectedPct =
    summary.monthlyRevenue > 0 ? Math.round((collected / summary.monthlyRevenue) * 100) : 0;
  const studentsWithDues = students.filter((s) => s.dueAmount - s.paidAmount > 0).length;

  const cards = [
    {
      label: 'إيرادات الشهر',
      value: <CurrencyText amount={summary.monthlyRevenue} />,
      icon: Wallet,
      iconColor: '#F47B20',
      showTrendIcon: true,
      deltaText: summary.monthComparisonLabel,
      deltaColor: 'var(--paid)',
    },
    {
      label: 'المدفوعات المحصّلة',
      value: <CurrencyText amount={collected} />,
      icon: ClipboardCheck,
      iconColor: '#167454',
      showTrendIcon: true,
      deltaText: `${formatArabicNumber(collectedPct)}٪ من الإيرادات`,
      deltaColor: 'var(--paid)',
    },
    {
      label: 'المبالغ المستحقة',
      value: <CurrencyText amount={outstanding} />,
      icon: AlertCircle,
      iconColor: '#C62828',
      showTrendIcon: false,
      deltaText: `${formatArabicNumber(studentsWithDues)} طلاب عليهم مستحقات`,
      deltaColor: 'var(--overdue)',
    },
    {
      label: 'الإيرادات المتوقعة',
      value: <CurrencyText amount={summary.expectedRevenue} />,
      icon: Calendar,
      iconColor: '#4167A8',
      showTrendIcon: false,
      deltaText: 'حتى نهاية الشهر',
      deltaColor: 'var(--mut)',
    },
    {
      label: 'نمو الإيرادات',
      value: summary.growthRateLabel,
      icon: BarChart3,
      iconColor: '#167454',
      showTrendIcon: true,
      deltaText: summary.growthAmountLabel,
      deltaColor: 'var(--paid)',
    },
  ];

  return (
    <section className="kpi-grid" aria-label="المؤشرات المالية الرئيسية">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.label} className="dz-card kpi-card">
            <div className="kpi-top">
              <span>{card.label}</span>
              <span
                className="kpi-ico"
                style={{
                  background: `color-mix(in srgb, ${card.iconColor} 14%, transparent)`,
                  color: card.iconColor,
                }}
              >
                <Icon size={18} strokeWidth={1.7} />
              </span>
            </div>
            <div className="kpi-val">{card.value}</div>
            <span className="kpi-delta" style={{ color: card.deltaColor }}>
              {card.showTrendIcon && <TrendingUp size={14} strokeWidth={1.9} />}
              {card.deltaText}
            </span>
          </div>
        );
      })}
    </section>
  );
}
