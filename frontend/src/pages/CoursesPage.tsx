import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { CurrencyText } from '@/components/common/CurrencyText';
import { LoadingState } from '@/components/common/StateViews';
import { StatusChip } from '@/components/common/StatusChip';
import { useToast } from '@/context/ToastContext';
import { portalService } from '@/services/portalService';
import type { CourseItem } from '@/types/portal';
import { formatArabicNumber } from '@/utils/formatters';

export function CoursesPage() {
  const { showToast } = useToast();
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void portalService.getCourses().then((res) => {
      setCourses(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <h2>الدورات التدريبية</h2>
          <p>إدارة المناهج والباقات التعليمية وأسعار الاشتراك.</p>
        </div>
        <button type="button" className="dz-btn pri" onClick={() => showToast('تم حفظ مسودة دورة جديدة')}>
          <BookOpen size={16} />
          إضافة دورة
        </button>
      </div>

      <div className="dz-card">
        <div className="table-wrap">
          <table className="dz-table">
            <thead>
              <tr>
                <th>الدورة</th>
                <th>المستوى</th>
                <th>عدد الدروس</th>
                <th>الطلاب المسجلون</th>
                <th>سعر الباقة</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course.id}>
                  <td>
                    <b>{course.title}</b>
                  </td>
                  <td>{course.level}</td>
                  <td>{formatArabicNumber(course.lessonsCount)} درسًا</td>
                  <td>{formatArabicNumber(course.enrolledCount)} طالبًا</td>
                  <td className="rem-val">
                    <CurrencyText amount={course.priceEgp} />
                  </td>
                  <td>
                    <StatusChip
                      tone={course.status === 'منشورة' ? 'paid' : 'partial'}
                      label={course.status}
                    />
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
