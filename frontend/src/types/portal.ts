export interface TeacherProfile {
  name: string;
  initials: string;
  role: string;
  email: string;
  academy: string;
  term: string;
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: 'payment' | 'overdue' | 'system';
}

export interface PortalStudent {
  id: number;
  name: string;
  group: string;
  course: string;
  attendanceRate: number;
  quizAverage: number;
  status: 'نشط' | 'يحتاج متابعة' | 'متفوق';
  phone: string;
}

export interface StudentGroup {
  id: string;
  name: string;
  course: string;
  studentsCount: number;
  schedule: string;
  level: string;
  progress: number;
}

export interface CourseItem {
  id: string;
  title: string;
  level: string;
  lessonsCount: number;
  enrolledCount: number;
  priceEgp: number;
  status: 'منشورة' | 'مسودة';
}

export interface LessonItem {
  id: string;
  title: string;
  course: string;
  durationMin: number;
  status: 'مكتمل' | 'مجدول';
  date: string;
}

export interface QuizItem {
  id: string;
  title: string;
  course: string;
  questionsCount: number;
  submissionsCount: number;
  averageScore: number;
  dueDate: string;
  status: 'نشط' | 'مغلق';
}

export interface QuestionBankItem {
  id: string;
  question: string;
  topic: string;
  difficulty: 'سهل' | 'متوسط' | 'صعب';
  type: 'اختيار من متعدد' | 'صح أو خطأ' | 'كتابة كود';
}

export interface StudentMistakeItem {
  id: string;
  studentName: string;
  topic: string;
  questionSummary: string;
  occurrences: number;
  severity: 'مرتفعة' | 'متوسطة';
}

export interface AttendanceRecord {
  id: string;
  studentName: string;
  group: string;
  date: string;
  status: 'حاضر' | 'غائب' | 'متأخر';
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  recipientsCount: number;
  category: string;
}
