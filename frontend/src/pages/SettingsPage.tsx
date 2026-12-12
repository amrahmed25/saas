import { useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme, type ThemeMode } from '@/context/ThemeContext';
import { useToast } from '@/context/ToastContext';
import { TEACHER_PROFILE } from '@/services/mockData';

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { showToast } = useToast();

  const [name, setName] = useState(TEACHER_PROFILE.name);
  const [email, setEmail] = useState(TEACHER_PROFILE.email);
  const [paymentAlerts, setPaymentAlerts] = useState(true);
  const [overdueAlerts, setOverdueAlerts] = useState(true);
  const [error, setError] = useState('');

  const themeOptions: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
    { value: 'light', label: 'الوضع الفاتح', icon: Sun },
    { value: 'dark', label: 'الوضع الداكن', icon: Moon },
    { value: 'system', label: 'تلقائي (النظام)', icon: Monitor },
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@')) {
      setError('يرجى إدخال الاسم والبريد الإلكتروني بشكل صحيح.');
      return;
    }
    setError('');
    showToast('تم حفظ الإعدادات بنجاح');
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <h2>إعدادات الحساب والواجهة</h2>
          <p>تخصيص المظهر العام، بيانات المعلّم، وتنبيهات المدفوعات.</p>
        </div>
      </div>

      <div className="charts-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="dz-card">
          <div className="card-head">
            <div>
              <h3>مظهر الواجهة</h3>
              <p>اختر بين الوضع الفاتح والوضع الداكن لـ DebugZ Academy</p>
            </div>
          </div>

          <div className="pay-methods">
            {themeOptions.map((opt) => {
              const Icon = opt.icon;
              const isSelected = theme === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  className={isSelected ? 'on' : undefined}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  onClick={() => {
                    setTheme(opt.value);
                    showToast(`تم تفعيل ${opt.label}`);
                  }}
                >
                  <Icon size={15} />
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: 22 }}>
            <h4 style={{ margin: '0 0 10px', fontSize: 15 }}>تفضيلات الإشعارات</h4>
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={paymentAlerts}
                onChange={(e) => setPaymentAlerts(e.target.checked)}
              />
              <span>تنبيه فوري عند تسجيل دفعة جديدة</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={overdueAlerts}
                onChange={(e) => setOverdueAlerts(e.target.checked)}
              />
              <span>إشعارات تلقائية للمدفوعات المتأخرة</span>
            </label>
          </div>
        </div>

        <form className="dz-card" onSubmit={handleSave} noValidate>
          <div className="card-head">
            <div>
              <h3>بيانات المعلّم</h3>
              <p>تحديث المعلومات الأساسية الظاهرة في البوابة</p>
            </div>
          </div>

          <label className="field-label">
            <span>الاسم الكامل</span>
            <input
              className="field-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="field-label">
            <span>البريد الإلكتروني</span>
            <input
              type="email"
              className="field-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          {error && (
            <p style={{ color: 'var(--overdue)', fontSize: 12, fontWeight: 700 }}>{error}</p>
          )}

          <button type="submit" className="dz-btn pri">
            حفظ التغييرات
          </button>
        </form>
      </div>
    </div>
  );
}
