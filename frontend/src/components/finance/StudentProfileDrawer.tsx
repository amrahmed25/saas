import { useEffect } from 'react';
import { Download, Plus, X } from 'lucide-react';
import { Avatar } from '@/components/common/Avatar';
import { CurrencyText } from '@/components/common/CurrencyText';
import { StatusChip } from '@/components/common/StatusChip';
import { useFinance } from '@/context/FinanceContext';
import { useToast } from '@/context/ToastContext';
import { exportService } from '@/services/exportService';
import { SUBSCRIPTION_STATUS_MAP, toEasternDigits } from '@/utils/formatters';

export function StudentProfileDrawer() {
  const {
    students,
    selectedStudentId,
    closeProfileDrawer,
    openPaymentModal,
  } = useFinance();
  const { showToast } = useToast();

  useEffect(() => {
    if (selectedStudentId === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProfileDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedStudentId, closeProfileDrawer]);

  if (selectedStudentId === null) return null;

  const student = students.find((s) => s.id === selectedStudentId);
  if (!student) return null;

  const remaining = student.dueAmount - student.paidAmount;
  const subMeta = SUBSCRIPTION_STATUS_MAP[student.subscriptionStatus];

  return (
    <>
      <div className="drawer-backdrop" onClick={closeProfileDrawer} aria-hidden="true" />
      <aside className="side-drawer" role="dialog" aria-modal="true" aria-label="الملف المالي">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>الملف المالي</h3>
          <button
            type="button"
            className="icon-btn"
            onClick={closeProfileDrawer}
            aria-label="إغلاق الملف المالي"
          >
            <X size={18} strokeWidth={1.7} />
          </button>
        </div>

        <div className="student-cell" style={{ margin: '18px 0' }}>
          <Avatar name={student.name} size="lg" />
          <div>
            <b style={{ fontSize: 17 }}>{student.name}</b>
            <small>{student.group}</small>
          </div>
          <span style={{ marginInlineStart: 'auto' }}>
            <StatusChip tone={student.paymentStatus} />
          </span>
        </div>

        <div className="mini4-grid" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
          <div className="dz-card" style={{ padding: 12 }}>
            <span>المستحق</span>
            <b style={{ fontSize: 15 }}>
              <CurrencyText amount={student.dueAmount} />
            </b>
          </div>

          <div className="dz-card" style={{ padding: 12 }}>
            <span>المدفوع</span>
            <b style={{ fontSize: 15, color: 'var(--paid)' }}>
              <CurrencyText amount={student.paidAmount} />
            </b>
          </div>

          <div className="dz-card" style={{ padding: 12 }}>
            <span>المتبقي</span>
            <b
              style={{
                fontSize: 15,
                color: remaining > 0 ? 'var(--overdue)' : 'var(--paid)',
              }}
            >
              <CurrencyText amount={remaining} />
            </b>
          </div>
        </div>

        <div className="drawer-row">
          <span>الباقة</span>
          <b>{student.plan}</b>
        </div>
        <div className="drawer-row">
          <span>حالة الاشتراك</span>
          <StatusChip tone={subMeta.tone} label={subMeta.label} />
        </div>
        <div className="drawer-row">
          <span>بداية الاشتراك</span>
          <b>{toEasternDigits(student.subscriptionStart)}</b>
        </div>
        <div className="drawer-row">
          <span>نهاية الاشتراك</span>
          <b>{toEasternDigits(student.subscriptionEnd)}</b>
        </div>
        <div className="drawer-row">
          <span>الدفعة القادمة</span>
          <b>{toEasternDigits(student.nextPaymentDate)}</b>
        </div>

        <h4 style={{ margin: '20px 0 4px', fontSize: 15, fontWeight: 700 }}>سجل المدفوعات</h4>
        <ul className="timeline-list">
          {student.history.length === 0 ? (
            <li style={{ color: 'var(--mut)' }}>لا توجد مدفوعات بعد</li>
          ) : (
            student.history.map((item) => (
              <li key={item.id}>
                <div>
                  <b>
                    <CurrencyText amount={item.amount} />
                  </b>
                  <small>{item.method}</small>
                </div>
                <div style={{ textAlign: 'end' }}>
                  {toEasternDigits(item.date)}
                  <small style={{ color: 'var(--paid)' }}>{item.status}</small>
                </div>
              </li>
            ))
          )}
        </ul>

        <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
          <button
            type="button"
            className="dz-btn pri"
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={() => {
              closeProfileDrawer();
              openPaymentModal(student.id);
            }}
          >
            <Plus size={16} strokeWidth={1.7} />
            تسجيل دفعة
          </button>
          <button
            type="button"
            className="dz-btn"
            onClick={() => {
              showToast('جارٍ تجهيز ملف PDF…');
              exportService.triggerPrintPdf();
            }}
          >
            <Download size={16} strokeWidth={1.7} />
            PDF
          </button>
        </div>
      </aside>
    </>
  );
}
