import { useEffect, useState } from 'react';
import { LoadingState } from '@/components/common/StateViews';
import { StatusChip } from '@/components/common/StatusChip';
import { useToast } from '@/context/ToastContext';
import { portalService } from '@/services/portalService';
import type { AttendanceRecord } from '@/types/portal';
import { toEasternDigits } from '@/utils/formatters';

export function AttendancePage() {
  const { showToast } = useToast();
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void portalService.getAttendance().then((res) => {
      setRecords(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  const updateStatus = (id: string, status: AttendanceRecord['status']) => {
    setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    showToast('تم تحديث سجل الحضور');
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <h2>سجل الحضور</h2>
          <p>تسجيل ومتابعة حضور الطلاب في الجلسات المباشرة.</p>
        </div>
      </div>

      <div className="dz-card">
        <div className="table-wrap">
          <table className="dz-table">
            <thead>
              <tr>
                <th>الطالب</th>
                <th>المجموعة</th>
                <th>التاريخ</th>
                <th>الحالة</th>
                <th>تحديث سريع</th>
              </tr>
            </thead>
            <tbody>
              {records.map((rec) => {
                const tone =
                  rec.status === 'حاضر' ? 'paid' : rec.status === 'متأخر' ? 'partial' : 'overdue';
                return (
                  <tr key={rec.id}>
                    <td>
                      <b>{rec.studentName}</b>
                    </td>
                    <td>{rec.group}</td>
                    <td>{toEasternDigits(rec.date)}</td>
                    <td>
                      <StatusChip tone={tone} label={rec.status} />
                    </td>
                    <td>
                      <select
                        className="dz-select"
                        style={{ height: 32, fontSize: 12 }}
                        value={rec.status}
                        onChange={(e) =>
                          updateStatus(rec.id, e.target.value as AttendanceRecord['status'])
                        }
                      >
                        <option value="حاضر">حاضر</option>
                        <option value="متأخر">متأخر</option>
                        <option value="غائب">غائب</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
