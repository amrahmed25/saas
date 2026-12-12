import { useEffect, useState } from 'react';
import { ClipboardCheck } from 'lucide-react';
import { LoadingState } from '@/components/common/StateViews';
import { StatusChip } from '@/components/common/StatusChip';
import { useToast } from '@/context/ToastContext';
import { portalService } from '@/services/portalService';
import type { QuizItem } from '@/types/portal';
import { formatArabicNumber, toEasternDigits } from '@/utils/formatters';

export function QuizzesPage() {
  const { showToast } = useToast();
  const [quizzes, setQuizzes] = useState<QuizItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void portalService.getQuizzes().then((res) => {
      setQuizzes(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  const toggleStatus = (id: string) => {
    setQuizzes((prev) =>
      prev.map((q) =>
        q.id === id ? { ...q, status: q.status === 'نشط' ? 'مغلق' : 'نشط' } : q,
      ),
    );
    showToast('تم تحديث حالة الاختبار');
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <h2>الاختبارات والتقييمات</h2>
          <p>إدارة اختبارات الدورات ومتوسط درجات الطلاب.</p>
        </div>
        <button type="button" className="dz-btn pri" onClick={() => showToast('تم تجهيز محرر الاختبارات')}>
          <ClipboardCheck size={16} />
          اختبار جديد
        </button>
      </div>

      <div className="dz-card">
        <div className="table-wrap">
          <table className="dz-table">
            <thead>
              <tr>
                <th>الاختبار</th>
                <th>الدورة</th>
                <th>عدد الأسئلة</th>
                <th>التسليمات</th>
                <th>متوسط الدرجات</th>
                <th>تاريخ التسليم</th>
                <th>الحالة</th>
                <th>إجراء</th>
              </tr>
            </thead>
            <tbody>
              {quizzes.map((quiz) => (
                <tr key={quiz.id}>
                  <td>
                    <b>{quiz.title}</b>
                  </td>
                  <td>{quiz.course}</td>
                  <td>{formatArabicNumber(quiz.questionsCount)} سؤالًا</td>
                  <td>{formatArabicNumber(quiz.submissionsCount)}</td>
                  <td>{formatArabicNumber(quiz.averageScore)}٪</td>
                  <td>{toEasternDigits(quiz.dueDate)}</td>
                  <td>
                    <StatusChip
                      tone={quiz.status === 'نشط' ? 'paid' : 'unpaid'}
                      label={quiz.status}
                    />
                  </td>
                  <td>
                    <button type="button" className="dz-btn sm" onClick={() => toggleStatus(quiz.id)}>
                      {quiz.status === 'نشط' ? 'إغلاق' : 'تفعيل'}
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
