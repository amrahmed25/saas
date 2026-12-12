import { useEffect, useState } from 'react';
import { Calendar, Layers, Users } from 'lucide-react';
import { LoadingState } from '@/components/common/StateViews';
import { StatusChip } from '@/components/common/StatusChip';
import { useToast } from '@/context/ToastContext';
import { portalService } from '@/services/portalService';
import type { StudentGroup } from '@/types/portal';
import { formatArabicNumber } from '@/utils/formatters';

export function GroupsPage() {
  const { showToast } = useToast();
  const [groups, setGroups] = useState<StudentGroup[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void portalService.getGroups().then((res) => {
      setGroups(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <h2>المجموعات الدراسية</h2>
          <p>توزيع الطلاب حسب المستويات وجداول المحاضرات الأسبوعية.</p>
        </div>
        <button
          type="button"
          className="dz-btn pri"
          onClick={() => showToast('تم فتح نموذج إنشاء مجموعة جديدة')}
        >
          <Layers size={16} />
          مجموعة جديدة
        </button>
      </div>

      <div className="reports-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
        {groups.map((group) => (
          <div key={group.id} className="dz-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4 style={{ margin: 0 }}>{group.name}</h4>
              <StatusChip tone="active" label={group.level} />
            </div>
            <p style={{ margin: '6px 0 12px', color: 'var(--mut)' }}>{group.course}</p>
            <div style={{ display: 'grid', gap: 6, fontSize: 13, color: 'var(--mut)', marginBottom: 12 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Users size={15} /> {formatArabicNumber(group.studentsCount)} طالبًا
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Calendar size={15} /> {group.schedule}
              </span>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700 }}>
                <span>تقدم المنهج</span>
                <span>{formatArabicNumber(group.progress)}٪</span>
              </div>
              <div className="progress-bar">
                <i style={{ width: `${group.progress}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
