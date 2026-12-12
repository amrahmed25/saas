import { Mail } from 'lucide-react';
import { CurrencyText } from '@/components/common/CurrencyText';
import { StatusChip } from '@/components/common/StatusChip';
import { StudentCell } from '@/components/finance/StudentCell';
import type { StudentFinanceRecord } from '@/types/finance';
import { formatArabicNumber, toEasternDigits } from '@/utils/formatters';

interface DuesTabProps {
  students: StudentFinanceRecord[];
  onSendReminder: (student: StudentFinanceRecord) => void;
  onRecordPayment: (studentId: number) => void;
}

export function DuesTab({ students, onSendReminder, onRecordPayment }: DuesTabProps) {
  const outstandingStudents = students
    .filter((s) => s.dueAmount - s.paidAmount > 0)
    .sort((a, b) => b.dueAmount - b.paidAmount - (a.dueAmount - a.paidAmount));

  const byStatus = (status: StudentFinanceRecord['paymentStatus']) =>
    outstandingStudents.filter((s) => s.paymentStatus === status);

  const sumRemaining = (list: StudentFinanceRecord[]) =>
    list.reduce((acc, s) => acc + (s.dueAmount - s.paidAmount), 0);

  const unpaidList = byStatus('unpaid');
  const partialList = byStatus('partial');
  const overdueList = byStatus('overdue');

  return (
    <div>
      <div className="mini4-grid">
        <div className="dz-card">
          <span>غير مدفوعين ({formatArabicNumber(unpaidList.length)})</span>
          <b>
            <CurrencyText amount={sumRemaining(unpaidList)} />
          </b>
        </div>

        <div className="dz-card">
          <span>دفعات جزئية ({formatArabicNumber(partialList.length)})</span>
          <b>
            <CurrencyText amount={sumRemaining(partialList)} />
          </b>
        </div>

        <div className="dz-card" style={{ borderColor: 'var(--overdue)' }}>
          <span style={{ color: 'var(--overdue)' }}>
            متأخرة ({formatArabicNumber(overdueList.length)})
          </span>
          <b style={{ color: 'var(--overdue)' }}>
            <CurrencyText amount={sumRemaining(overdueList)} />
          </b>
        </div>

        <div className="dz-card">
          <span>إجمالي المستحق</span>
          <b>
            <CurrencyText amount={sumRemaining(outstandingStudents)} />
          </b>
        </div>
      </div>

      <div className="dz-card">
        <div className="table-wrap">
          <table className="dz-table">
            <thead>
              <tr>
                <th>الطالب</th>
                <th>الباقة</th>
                <th>المتبقي</th>
                <th>الحالة</th>
                <th>تاريخ الاستحقاق</th>
                <th>إجراء</th>
              </tr>
            </thead>
            <tbody>
              {outstandingStudents.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: 40, color: 'var(--paid)' }}>
                    جميع الطلاب سددوا مستحقاتهم بالكامل
                  </td>
                </tr>
              ) : (
                outstandingStudents.map((student) => {
                  const remaining = student.dueAmount - student.paidAmount;
                  const isOverdue = student.paymentStatus === 'overdue';
                  return (
                    <tr key={student.id} className={isOverdue ? 'od' : undefined}>
                      <td>
                        <StudentCell student={student} />
                      </td>
                      <td>{student.plan}</td>
                      <td className={`rem-val ${isOverdue ? 'o' : ''}`}>
                        <CurrencyText amount={remaining} />
                      </td>
                      <td>
                        <StatusChip tone={student.paymentStatus} />
                      </td>
                      <td>
                        {toEasternDigits(student.nextPaymentDate)}
                        {student.overdueDays > 0 && (
                          <>
                            {' '}
                            ·{' '}
                            <b style={{ color: 'var(--overdue)' }}>
                              {formatArabicNumber(student.overdueDays)} يومًا
                            </b>
                          </>
                        )}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className="dz-btn sm"
                            onClick={() => onSendReminder(student)}
                          >
                            <Mail size={14} strokeWidth={1.7} />
                            إرسال تذكير
                          </button>
                          <button
                            type="button"
                            className="dz-btn sm"
                            onClick={() => onRecordPayment(student.id)}
                          >
                            تسجيل دفعة
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
