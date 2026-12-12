import { Eye } from 'lucide-react';
import { CurrencyText } from '@/components/common/CurrencyText';
import { Pagination } from '@/components/common/Pagination';
import { StatusChip } from '@/components/common/StatusChip';
import { StudentCell } from '@/components/finance/StudentCell';
import { StudentFilterToolbar } from '@/components/finance/StudentFilterToolbar';
import { usePagination } from '@/hooks/usePagination';
import type { PaymentStatus, StudentFinanceRecord } from '@/types/finance';
import { formatArabicNumber, toEasternDigits } from '@/utils/formatters';

interface StudentPaymentsTabProps {
  students: StudentFinanceRecord[];
  allGroups: string[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  groupFilter: string;
  onGroupChange: (value: string) => void;
  statusFilter: PaymentStatus | '';
  onStatusChange: (value: PaymentStatus | '') => void;
  onViewProfile: (studentId: number) => void;
}

export function StudentPaymentsTab({
  students,
  allGroups,
  searchQuery,
  onSearchChange,
  groupFilter,
  onGroupChange,
  statusFilter,
  onStatusChange,
  onViewProfile,
}: StudentPaymentsTabProps) {
  const { page, setPage, totalPages, paginatedItems, totalItems, startIndex, endIndex } =
    usePagination(students, 6);

  return (
    <div>
      <StudentFilterToolbar
        searchQuery={searchQuery}
        onSearchChange={(v) => {
          setPage(1);
          onSearchChange(v);
        }}
        groupFilter={groupFilter}
        onGroupChange={(v) => {
          setPage(1);
          onGroupChange(v);
        }}
        statusFilter={statusFilter}
        onStatusChange={(v) => {
          setPage(1);
          onStatusChange(v);
        }}
        groups={allGroups}
      />

      <div className="dz-card">
        <div className="table-wrap">
          <table className="dz-table">
            <thead>
              <tr>
                <th>الطالب</th>
                <th>باقة الاشتراك</th>
                <th>المستحق</th>
                <th>المدفوع</th>
                <th>المتبقي</th>
                <th>الحالة</th>
                <th>الدفعة القادمة</th>
                <th aria-label="إجراءات" />
              </tr>
            </thead>
            <tbody>
              {paginatedItems.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 40, color: 'var(--mut)' }}>
                    لا توجد نتائج مطابقة
                  </td>
                </tr>
              ) : (
                paginatedItems.map((student) => {
                  const remaining = student.dueAmount - student.paidAmount;
                  const progressPct =
                    student.dueAmount > 0
                      ? Math.min(100, Math.round((student.paidAmount / student.dueAmount) * 100))
                      : 0;
                  const remClass =
                    remaining === 0
                      ? 'rem-val z'
                      : student.paymentStatus === 'overdue'
                        ? 'rem-val o'
                        : 'rem-val';

                  return (
                    <tr
                      key={student.id}
                      className={student.paymentStatus === 'overdue' ? 'od' : undefined}
                    >
                      <td>
                        <StudentCell student={student} />
                      </td>
                      <td>{student.plan}</td>
                      <td>
                        <CurrencyText amount={student.dueAmount} />
                      </td>
                      <td>
                        <CurrencyText amount={student.paidAmount} />
                        <div className="progress-bar" aria-hidden="true">
                          <i style={{ width: `${progressPct}%` }} />
                        </div>
                      </td>
                      <td className={remClass}>
                        <CurrencyText amount={remaining} />
                      </td>
                      <td>
                        <StatusChip tone={student.paymentStatus} />
                      </td>
                      <td>
                        {toEasternDigits(student.nextPaymentDate)}
                        {student.overdueDays > 0 && (
                          <small
                            style={{
                              display: 'block',
                              color: 'var(--overdue)',
                              fontWeight: 700,
                            }}
                          >
                            متأخر {formatArabicNumber(student.overdueDays)} يومًا
                          </small>
                        )}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="dz-btn sm"
                          onClick={() => onViewProfile(student.id)}
                        >
                          <Eye size={14} strokeWidth={1.7} />
                          الملف المالي
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        startIndex={startIndex}
        endIndex={endIndex}
        totalItems={totalItems}
        onPageChange={setPage}
      />
    </div>
  );
}
