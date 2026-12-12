import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { AchievementsPage } from '@/pages/AchievementsPage';
import { AttendancePage } from '@/pages/AttendancePage';
import { CoursesPage } from '@/pages/CoursesPage';
import { FinancePage } from '@/pages/FinancePage';
import { GroupsPage } from '@/pages/GroupsPage';
import { HelpCenterPage } from '@/pages/HelpCenterPage';
import { LessonsPage } from '@/pages/LessonsPage';
import { MistakesPage } from '@/pages/MistakesPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { OverviewPage } from '@/pages/OverviewPage';
import { QuestionBankPage } from '@/pages/QuestionBankPage';
import { QuizzesPage } from '@/pages/QuizzesPage';
import { ReportsPage } from '@/pages/ReportsPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { StudentsPage } from '@/pages/StudentsPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Navigate to="/overview" replace />} />
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/groups" element={<GroupsPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/lessons" element={<LessonsPage />} />
          <Route path="/quizzes" element={<QuizzesPage />} />
          <Route path="/question-bank" element={<QuestionBankPage />} />
          <Route path="/student-mistakes" element={<MistakesPage />} />
          <Route path="/attendance" element={<AttendancePage />} />
          <Route path="/finance" element={<FinancePage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/help" element={<HelpCenterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
