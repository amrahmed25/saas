import { NavLink } from 'react-router-dom';
import {
  AlertCircle,
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  ClipboardCheck,
  Code2,
  HelpCircle,
  Layers,
  LayoutGrid,
  PlayCircle,
  Settings,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface NavEntry {
  type: 'link';
  label: string;
  to: string;
  icon: LucideIcon;
}

interface NavGroup {
  type: 'group';
  label: string;
}

type SidebarItem = NavEntry | NavGroup;

const NAV_ITEMS: SidebarItem[] = [
  { type: 'link', label: 'نظرة عامة', to: '/overview', icon: LayoutGrid },
  { type: 'group', label: 'إدارة التعلم' },
  { type: 'link', label: 'الطلاب', to: '/students', icon: Users },
  { type: 'link', label: 'المجموعات', to: '/groups', icon: Layers },
  { type: 'link', label: 'الدورات', to: '/courses', icon: BookOpen },
  { type: 'link', label: 'الدروس', to: '/lessons', icon: PlayCircle },
  { type: 'link', label: 'الاختبارات', to: '/quizzes', icon: ClipboardCheck },
  { type: 'link', label: 'بنك الأسئلة', to: '/question-bank', icon: HelpCircle },
  { type: 'link', label: 'أخطاء الطلاب', to: '/student-mistakes', icon: AlertCircle },
  { type: 'group', label: 'المتابعة والإعدادات' },
  { type: 'link', label: 'الحضور', to: '/attendance', icon: Calendar },
  { type: 'link', label: 'المالية والمدفوعات', to: '/finance', icon: Wallet },
  { type: 'link', label: 'التقارير', to: '/reports', icon: BarChart3 },
  { type: 'link', label: 'الإنجازات', to: '/achievements', icon: Award },
  { type: 'link', label: 'الإعدادات', to: '/settings', icon: Settings },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/45 z-[65] md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside className={`sidebar-nav ${isOpen ? 'on' : ''}`} aria-label="القائمة الرئيسية">
        <div className="flex items-center justify-between">
          <NavLink to="/finance" className="brand-logo" onClick={onClose}>
            <div className="brand-badge">
              <Code2 size={18} strokeWidth={1.8} />
            </div>
            <div>
              <b>DebugZ</b>
              <small>ACADEMY</small>
            </div>
          </NavLink>
          <button
            type="button"
            className="mobile-menu-btn icon-btn"
            style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', marginBottom: 14 }}
            onClick={onClose}
            aria-label="إغلاق القائمة"
          >
            <X size={18} />
          </button>
        </div>

        <nav style={{ flex: 1 }}>
          {NAV_ITEMS.map((item, idx) => {
            if (item.type === 'group') {
              return (
                <div key={`grp-${idx}`} className="nav-group-title">
                  {item.label}
                </div>
              );
            }
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) => `nav-item ${isActive ? 'on' : ''}`}
              >
                <Icon size={18} strokeWidth={1.7} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          <NavLink
            to="/help"
            onClick={onClose}
            className={({ isActive }) => `nav-item nav-help ${isActive ? 'on' : ''}`}
          >
            <HelpCircle size={18} strokeWidth={1.7} />
            <span>مركز المساعدة</span>
          </NavLink>
        </nav>
      </aside>
    </>
  );
}
