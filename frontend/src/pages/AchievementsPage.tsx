import { useEffect, useState } from 'react';
import { Award } from 'lucide-react';
import { LoadingState } from '@/components/common/StateViews';
import { StatusChip } from '@/components/common/StatusChip';
import { useToast } from '@/context/ToastContext';
import { portalService } from '@/services/portalService';
import type { AchievementBadge } from '@/types/portal';
import { formatArabicNumber } from '@/utils/formatters';

export function AchievementsPage() {
  const { showToast } = useToast();
  const [badges, setBadges] = useState<AchievementBadge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void portalService.getAchievements().then((res) => {
      setBadges(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <h2>الإنجازات والأوسمة</h2>
          <p>تحفيز الطلاب ومنح الشارات التقديرية بناءً على التقدم والالتزام.</p>
        </div>
      </div>

      <div className="reports-grid">
        {badges.map((badge) => (
          <div key={badge.id} className="dz-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <span
                className="kpi-ico"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: 'color-mix(in srgb, var(--or) 14%, transparent)',
                  color: 'var(--or)',
                }}
              >
                <Award size={20} />
              </span>
              <StatusChip tone="active" label={badge.category} />
            </div>
            <h4>{badge.title}</h4>
            <p>{badge.description}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <small style={{ color: 'var(--mut)', fontWeight: 700 }}>
                حصل عليها {formatArabicNumber(badge.recipientsCount)} طلاب
              </small>
              <button
                type="button"
                className="dz-btn sm"
                onClick={() => showToast(`تم منح وسام "${badge.title}" بنجاح`)}
              >
                منح لطالب
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
