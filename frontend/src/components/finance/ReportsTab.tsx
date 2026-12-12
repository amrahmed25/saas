import { useState } from 'react';
import { AlertCircle, BarChart3, Download, Wallet } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import { exportService } from '@/services/exportService';
import type { StudentFinanceRecord, TransactionRecord } from '@/types/finance';
import { validateDateRange } from '@/utils/validators';

interface ReportsTabProps {
  students: StudentFinanceRecord[];
  transactions: TransactionRecord[];
}

const REPORT_CARDS = [
  {
    id: 'monthly-revenue',
    title: 'تقرير الإيرادات الشهري',
    description: 'إجمالي الإيرادات والمحصّل والنمو مقارنةً بالأشهر السابقة.',
    icon: BarChart3,
  },
  {
    id: 'payments-summary',
    title: 'ملخص المدفوعات',
    description: 'كل المعاملات حسب الطالب وطريقة الدفع والحالة.',
    icon: Wallet,
  },
  {
    id: 'dues-report',
    title: 'تقرير المبالغ المستحقة',
    description: 'الطلاب غير المسددين والمتأخرين وإجمالي المتبقي.',
    icon: AlertCircle,
  },
] as const;

export function ReportsTab({ students, transactions }: ReportsTabProps) {
  const { showToast } = useToast();
  const [dateFrom, setDateFrom] = useState('2026-09-01');
  const [dateTo, setDateTo] = useState('2026-10-18');
  const [dateError, setDateError] = useState<string | null>(null);

  const handleGenerateCustom = () => {
    const err = validateDateRange(dateFrom, dateTo);
    if (err) {
      setDateError(err);
      return;
    }
    setDateError(null);
    exportService.exportStudentsExcelCsv(students, `debugz-report-${dateFrom}-to-${dateTo}`);
    showToast('جارٍ تجهيز ملف التقرير المخصص…');
  };

  const handleExport = (reportId: string, format: 'Excel' | 'PDF') => {
    if (format === 'Excel') {
      if (reportId === 'payments-summary') {
        exportService.exportTransactionsCsv(transactions, `debugz-${reportId}`);
      } else if (reportId === 'dues-report') {
        exportService.exportStudentsExcelCsv(
          students.filter((s) => s.dueAmount - s.paidAmount > 0),
          `debugz-${reportId}`,
        );
      } else {
        exportService.exportStudentsExcelCsv(students, `debugz-${reportId}`);
      }
      showToast('جارٍ تجهيز ملف Excel…');
      return;
    }

    showToast('جارٍ تجهيز ملف PDF…');
    exportService.triggerPrintPdf();
  };

  return (
    <div>
      <div className="dz-card" style={{ marginBottom: 14 }}>
        <div className="toolbar" style={{ margin: 0 }}>
          <b>نطاق زمني مخصص</b>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span>من</span>
            <input
              type="date"
              className="dz-select"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
            />
          </label>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span>إلى</span>
            <input
              type="date"
              className="dz-select"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
            />
          </label>
          <button type="button" className="dz-btn pri" onClick={handleGenerateCustom}>
            <Download size={16} strokeWidth={1.7} />
            إنشاء التقرير
          </button>
        </div>
        {dateError && (
          <p style={{ margin: '8px 0 0', color: 'var(--overdue)', fontSize: 12, fontWeight: 700 }}>
            {dateError}
          </p>
        )}
      </div>

      <div className="reports-grid">
        {REPORT_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.id} className="dz-card">
              <span
                className="kpi-ico"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: 'color-mix(in srgb, var(--or) 14%, transparent)',
                  color: 'var(--or)',
                }}
              >
                <Icon size={18} strokeWidth={1.7} />
              </span>
              <h4>{card.title}</h4>
              <p>{card.description}</p>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="dz-btn sm"
                  onClick={() => handleExport(card.id, 'Excel')}
                >
                  <Download size={14} strokeWidth={1.7} />
                  Excel
                </button>
                <button
                  type="button"
                  className="dz-btn sm"
                  onClick={() => handleExport(card.id, 'PDF')}
                >
                  <Download size={14} strokeWidth={1.7} />
                  PDF
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
