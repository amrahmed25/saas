import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'المالية والمدفوعات',
  '/finance': 'المالية والمدفوعات',
  '/overview': 'نظرة عامة',
  '/students': 'الطلاب',
  '/groups': 'المجموعات',
  '/courses': 'الدورات',
  '/lessons': 'الدروس',
  '/quizzes': 'الاختبارات',
  '/question-bank': 'بنك الأسئلة',
  '/student-mistakes': 'أخطاء الطلاب',
  '/attendance': 'الحضور',
  '/reports': 'التقارير',
  '/achievements': 'الإنجازات',
  '/settings': 'الإعدادات',
  '/help': 'مركز المساعدة',
};

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const pageTitle = ROUTE_TITLES[location.pathname] ?? 'بوابة المعلّم';

  return (
    <div className="app-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="main-area">
        <Topbar title={pageTitle} onOpenMenu={() => setSidebarOpen((prev) => !prev)} />

        <main className="page-wrap">
          <Outlet />
          <footer className="page-footer">
            <span>DebugZ Academy</span>
            <span>لوحة المعلّم · الفصل الدراسي الأول ٢٠٢٦</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
