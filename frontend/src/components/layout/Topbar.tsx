import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell, CheckCheck, Menu, Moon, Search, Settings, Sun, Wallet } from 'lucide-react';
import { Avatar } from '@/components/common/Avatar';
import { useTheme } from '@/context/ThemeContext';
import { useFinance } from '@/context/FinanceContext';
import { useToast } from '@/context/ToastContext';
import { portalService } from '@/services/portalService';
import type { AppNotification, TeacherProfile } from '@/types/portal';
import { TEACHER_PROFILE } from '@/services/mockData';

interface TopbarProps {
  title: string;
  onOpenMenu: () => void;
}

export function Topbar({ title, onOpenMenu }: TopbarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { resolvedTheme, toggleTheme } = useTheme();
  const { globalSearch, setGlobalSearch } = useFinance();
  const { showToast } = useToast();

  const [profile, setProfile] = useState<TeacherProfile>(TEACHER_PROFILE);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    void portalService.getTeacherProfile().then((res) => setProfile(res.data));
    void portalService.getNotifications().then((res) => setNotifications(res.data));
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('تم تحديد جميع الإشعارات كمقروءة');
  };

  const handleSearchChange = (value: string) => {
    setGlobalSearch(value);
    if (value.trim() && location.pathname !== '/finance' && location.pathname !== '/') {
      navigate('/finance');
    }
  };

  return (
    <header className="topbar">
      <button
        type="button"
        className="icon-btn mobile-menu-btn"
        onClick={onOpenMenu}
        aria-label="القائمة"
      >
        <Menu size={18} strokeWidth={1.7} />
      </button>

      <div className="topbar-title">
        <small>مساحة المعلّم</small>
        <h1>{title}</h1>
      </div>

      <div style={{ flex: 1 }} />

      <label className="search-box">
        <Search size={18} strokeWidth={1.7} />
        <input
          type="search"
          value={globalSearch}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="ابحث عن طالب أو دفعة..."
          aria-label="ابحث عن طالب أو دفعة"
        />
      </label>

      <button
        type="button"
        className="icon-btn"
        onClick={toggleTheme}
        aria-label={resolvedTheme === 'dark' ? 'التبديل للوضع الفاتح' : 'التبديل للوضع الداكن'}
        title={resolvedTheme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
      >
        {resolvedTheme === 'dark' ? (
          <Sun size={18} strokeWidth={1.7} />
        ) : (
          <Moon size={18} strokeWidth={1.7} />
        )}
      </button>

      <div ref={notifRef} style={{ position: 'relative' }}>
        <button
          type="button"
          className={`icon-btn ${unreadCount > 0 ? 'dot' : ''}`}
          onClick={() => setNotifOpen((prev) => !prev)}
          aria-label="الإشعارات"
          aria-expanded={notifOpen}
        >
          <Bell size={18} strokeWidth={1.7} />
        </button>

        {notifOpen && (
          <div
            className="dz-card topbar-dropdown topbar-notif-dropdown"
            style={{
              position: 'absolute',
              top: 'calc(100% + 10px)',
              insetInlineEnd: 0,
              width: 320,
              padding: 14,
              zIndex: 45,
              boxShadow: '0 14px 36px rgba(10, 18, 32, 0.16)',
            }}
            role="dialog"
            aria-label="الإشعارات"
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 10,
              }}
            >
              <strong style={{ fontSize: 14 }}>الإشعارات</strong>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllRead}
                  style={{
                    background: 'none',
                    border: 0,
                    color: 'var(--or)',
                    fontSize: 12,
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <CheckCheck size={14} />
                  تحديد كمقروء
                </button>
              )}
            </div>

            <div style={{ display: 'grid', gap: 8 }}>
              {notifications.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    setNotifications((prev) =>
                      prev.map((n) => (n.id === item.id ? { ...n, read: true } : n)),
                    );
                  }}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: item.read ? 'transparent' : 'var(--soft)',
                    border: '1px solid var(--line)',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 8,
                      fontWeight: 700,
                      fontSize: 13,
                    }}
                  >
                    <span>{item.title}</span>
                    {!item.read && (
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          background: 'var(--or)',
                          marginTop: 5,
                          flexShrink: 0,
                        }}
                      />
                    )}
                  </div>
                  <p style={{ margin: '4px 0', fontSize: 12, color: 'var(--mut)' }}>
                    {item.description}
                  </p>
                  <small style={{ color: 'var(--mut)', fontSize: 11 }}>{item.time}</small>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div ref={profileRef} style={{ position: 'relative' }}>
        <button
          type="button"
          className="profile-chip"
          onClick={() => setProfileOpen((prev) => !prev)}
          aria-expanded={profileOpen}
          aria-label="قائمة الحساب"
        >
          <Avatar name={profile.name} initialsOverride={profile.initials} />
          <div>
            <b style={{ display: 'block' }}>{profile.name}</b>
            <small>{profile.role}</small>
          </div>
        </button>

        {profileOpen && (
          <div
            className="dz-card topbar-dropdown topbar-profile-dropdown"
            style={{
              position: 'absolute',
              top: 'calc(100% + 10px)',
              insetInlineEnd: 0,
              width: 230,
              padding: 12,
              zIndex: 45,
              boxShadow: '0 14px 36px rgba(10, 18, 32, 0.16)',
            }}
          >
            <div style={{ paddingBottom: 10, borderBottom: '1px solid var(--line)', marginBottom: 8 }}>
              <strong style={{ display: 'block' }}>{profile.name}</strong>
              <small style={{ color: 'var(--mut)', fontSize: 12 }}>{profile.email}</small>
            </div>
            <button
              type="button"
              className="nav-item"
              style={{ width: '100%', background: 'none', border: 0, color: 'var(--ink)' }}
              onClick={() => {
                setProfileOpen(false);
                navigate('/finance');
              }}
            >
              <Wallet size={16} />
              <span>المالية والمدفوعات</span>
            </button>
            <button
              type="button"
              className="nav-item"
              style={{ width: '100%', background: 'none', border: 0, color: 'var(--ink)' }}
              onClick={() => {
                setProfileOpen(false);
                navigate('/settings');
              }}
            >
              <Settings size={16} />
              <span>الإعدادات</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
