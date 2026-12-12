import { Eye } from 'lucide-react';
import { Pagination } from '@/components/common/Pagination';
import { StatusChip } from '@/components/common/StatusChip';
import { StudentCell } from '@/components/finance/StudentCell';
import { StudentFilterToolbar } from '@/components/finance/StudentFilterToolbar';
import { usePagination } from '@/hooks/usePagination';
import type { PaymentStatus, StudentFinanceRecord } from '@/types/finance';
import { SUBSCRIPTION_STATUS_MAP, toEasternDigits } from '@/utils/formatters';

interface SubscriptionsTabProps {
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

export function SubscriptionsTab({
  students,
  allGroups,
  searchQuery,
  onSearchChange,
  groupFilter,
  onGroupChange,
  statusFilter,
  onStatusChange,
  onViewProfile,
}: SubscriptionsTabProps) {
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
                <th>الباقة</th>
                <th>بداية الاشتراك</th>
                <th>نهاية الاشتراك</th>
                <th>حالة الاشتراك</th>
                <th>الدفع</th>
                <th aria-label="إجراءات" />
              </tr>
            </thead>
            <tbody>
              {paginatedItems.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: 40, color: 'var(--mut)' }}>
                    لا توجد اشتراكات مطابقة
                  </td>
                </tr>
              ) : (
                paginatedItems.map((student) => {
                  const subMeta = SUBSCRIPTION_STATUS_MAP[student.subscriptionStatus];
                  return (
                    <tr key={student.id}>
                      <td>
                        <StudentCell student={student} />
                      </td>
                      <td>{student.plan}</td>
                      <td>{toEasternDigits(student.subscriptionStart)}</td>
                      <td>{toEasternDigits(student.subscriptionEnd)}</td>
                      <td>
                        <StatusChip tone={subMeta.tone} label={subMeta.label} />
                      </td>
                      <td>
                        <StatusChip tone={student.paymentStatus} />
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
