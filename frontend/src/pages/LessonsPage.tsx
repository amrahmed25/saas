import { useEffect, useState } from 'react';
import { PlayCircle } from 'lucide-react';
import { LoadingState } from '@/components/common/StateViews';
import { StatusChip } from '@/components/common/StatusChip';
import { portalService } from '@/services/portalService';
import type { LessonItem } from '@/types/portal';
import { formatArabicNumber, toEasternDigits } from '@/utils/formatters';

export function LessonsPage() {
  const [lessons, setLessons] = useState<LessonItem[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void portalService.getLessons().then((res) => {
      setLessons(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  const filtered = lessons.filter((l) => !statusFilter || l.status === statusFilter);

  return (
    <div>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <h2>الدروس والمحاضرات</h2>
          <p>جدول الدروس المباشرة والمسجلة لكل دورة.</p>
        </div>
        <select className="dz-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">كل الحالات</option>
          <option value="مكتمل">مكتمل</option>
          <option value="مجدول">مجدول</option>
        </select>
      </div>

      <div className="dz-card">
        <div className="table-wrap">
          <table className="dz-table">
            <thead>
              <tr>
                <th>عنوان الدرس</th>
                <th>الدورة</th>
                <th>المدة</th>
                <th>التاريخ</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((lesson) => (
                <tr key={lesson.id}>
                  <td>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <PlayCircle size={16} style={{ color: 'var(--or)' }} />
                      <b>{lesson.title}</b>
                    </span>
                  </td>
                  <td>{lesson.course}</td>
                  <td>{formatArabicNumber(lesson.durationMin)} دقيقة</td>
                  <td>{toEasternDigits(lesson.date)}</td>
                  <td>
                    <StatusChip
                      tone={lesson.status === 'مكتمل' ? 'paid' : 'active'}
                      label={lesson.status}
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
