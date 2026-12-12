import { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import { LoadingState } from '@/components/common/StateViews';
import { StatusChip } from '@/components/common/StatusChip';
import { useToast } from '@/context/ToastContext';
import { portalService } from '@/services/portalService';
import type { StudentMistakeItem } from '@/types/portal';
import { formatArabicNumber } from '@/utils/formatters';

export function MistakesPage() {
  const { showToast } = useToast();
  const [mistakes, setMistakes] = useState<StudentMistakeItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void portalService.getStudentMistakes().then((res) => {
      setMistakes(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <h2>أخطاء الطلاب المتكررة</h2>
          <p>تحليل نقاط الضعف الشائعة لتوجيه المراجعة الفردية.</p>
        </div>
      </div>

      <div className="dz-card">
        <div className="table-wrap">
          <table className="dz-table">
            <thead>
              <tr>
                <th>الطالب</th>
                <th>الموضوع</th>
                <th>ملخص الخطأ</th>
                <th>التكرار</th>
                <th>الأولوية</th>
                <th>إجراء</th>
              </tr>
            </thead>
            <tbody>
              {mistakes.map((item) => (
                <tr key={item.id}>
                  <td>
                    <b>{item.studentName}</b>
                  </td>
                  <td>{item.topic}</td>
                  <td>{item.questionSummary}</td>
                  <td>{formatArabicNumber(item.occurrences)} مرات</td>
                  <td>
                    <StatusChip
                      tone={item.severity === 'مرتفعة' ? 'overdue' : 'partial'}
                      label={item.severity}
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="dz-btn sm"
                      onClick={() => showToast(`تم إرسال تمرين مراجعة إلى ${item.studentName}`)}
                    >
                      <Mail size={14} />
                      إرسال مراجعة
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
