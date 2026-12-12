import type {
  FinanceMonthKey,
  FinanceSummaryMetrics,
  MonthlyRevenuePoint,
  PaymentMethod,
  StudentFinanceRecord,
  TransactionRecord,
} from '@/types/finance';
import type {
  AchievementBadge,
  AppNotification,
  AttendanceRecord,
  CourseItem,
  LessonItem,
  PortalStudent,
  QuestionBankItem,
  QuizItem,
  StudentGroup,
  StudentMistakeItem,
  TeacherProfile,
} from '@/types/portal';

const HISTORY_METHODS: PaymentMethod[] = ['فودافون كاش', 'إنستاباي', 'تحويل بنكي'];

function buildInitialHistory(id: number, paidAmount: number) {
  if (!paidAmount) return [];
  if (paidAmount > 1000) {
    const first = Math.round(paidAmount / 2);
    const second = paidAmount - first;
    return [
      {
        id: `H-${id}-1`,
        amount: first,
        method: HISTORY_METHODS[0],
        date: '05/09/2026',
        status: 'مكتملة' as const,
      },
      {
        id: `H-${id}-2`,
        amount: second,
        method: HISTORY_METHODS[1],
        date: '25/09/2026',
        status: 'مكتملة' as const,
      },
    ];
  }
  return [
    {
      id: `H-${id}-1`,
      amount: paidAmount,
      method: HISTORY_METHODS[0],
      date: '05/09/2026',
      status: 'مكتملة' as const,
    },
  ];
}

export const INITIAL_FINANCE_STUDENTS: StudentFinanceRecord[] = [
  {
    id: 0,
    name: 'سارة خالد',
    plan: 'أساسيات بايثون',
    dueAmount: 1800,
    paidAmount: 1800,
    nextPaymentDate: '01/11/2026',
    paymentStatus: 'paid',
    group: 'المبتدئين',
    subscriptionStatus: 'active',
    subscriptionStart: '01/09/2026',
    subscriptionEnd: '31/12/2026',
    overdueDays: 0,
    history: buildInitialHistory(0, 1800),
  },
  {
    id: 1,
    name: 'محمد عمر يوسف',
    plan: 'هياكل البيانات',
    dueAmount: 2400,
    paidAmount: 1200,
    nextPaymentDate: '25/10/2026',
    paymentStatus: 'partial',
    group: 'المستوى الثاني',
    subscriptionStatus: 'active',
    subscriptionStart: '15/09/2026',
    subscriptionEnd: '15/01/2027',
    overdueDays: 0,
    history: buildInitialHistory(1, 1200),
  },
  {
    id: 2,
    name: 'ليلى حسن',
    plan: 'تطوير الويب',
    dueAmount: 3200,
    paidAmount: 3200,
    nextPaymentDate: '05/11/2026',
    paymentStatus: 'active',
    group: 'مجموعة الويب',
    subscriptionStatus: 'active',
    subscriptionStart: '05/09/2026',
    subscriptionEnd: '05/03/2027',
    overdueDays: 0,
    history: buildInitialHistory(2, 3200),
  },
  {
    id: 3,
    name: 'عمر طارق',
    plan: 'أساسيات بايثون',
    dueAmount: 1800,
    paidAmount: 0,
    nextPaymentDate: '22/10/2026',
    paymentStatus: 'unpaid',
    group: 'المبتدئين',
    subscriptionStatus: 'pending',
    subscriptionStart: '22/10/2026',
    subscriptionEnd: '22/01/2027',
    overdueDays: 0,
    history: buildInitialHistory(3, 0),
  },
  {
    id: 4,
    name: 'نور الدين إبراهيم',
    plan: 'تطوير الويب',
    dueAmount: 3200,
    paidAmount: 800,
    nextPaymentDate: '05/10/2026',
    paymentStatus: 'overdue',
    group: 'مجموعة الويب',
    subscriptionStatus: 'active',
    subscriptionStart: '05/09/2026',
    subscriptionEnd: '05/03/2027',
    overdueDays: 13,
    history: buildInitialHistory(4, 800),
  },
  {
    id: 5,
    name: 'مريم عادل',
    plan: 'هياكل البيانات',
    dueAmount: 2400,
    paidAmount: 2400,
    nextPaymentDate: '01/12/2026',
    paymentStatus: 'paid',
    group: 'المستوى الثاني',
    subscriptionStatus: 'active',
    subscriptionStart: '01/09/2026',
    subscriptionEnd: '01/01/2027',
    overdueDays: 0,
    history: buildInitialHistory(5, 2400),
  },
  {
    id: 6,
    name: 'يوسف مصطفى',
    plan: 'الأمن السيبراني',
    dueAmount: 2800,
    paidAmount: 1400,
    nextPaymentDate: '30/10/2026',
    paymentStatus: 'partial',
    group: 'مجموعة الأمن',
    subscriptionStatus: 'active',
    subscriptionStart: '30/09/2026',
    subscriptionEnd: '30/03/2027',
    overdueDays: 0,
    history: buildInitialHistory(6, 1400),
  },
  {
    id: 7,
    name: 'هدى سمير',
    plan: 'أساسيات بايثون',
    dueAmount: 1800,
    paidAmount: 1800,
    nextPaymentDate: '10/11/2026',
    paymentStatus: 'active',
    group: 'المبتدئين',
    subscriptionStatus: 'active',
    subscriptionStart: '10/09/2026',
    subscriptionEnd: '10/12/2026',
    overdueDays: 0,
    history: buildInitialHistory(7, 1800),
  },
  {
    id: 8,
    name: 'كريم أشرف',
    plan: 'تطوير الويب',
    dueAmount: 3200,
    paidAmount: 0,
    nextPaymentDate: '28/09/2026',
    paymentStatus: 'overdue',
    group: 'مجموعة الويب',
    subscriptionStatus: 'expired',
    subscriptionStart: '28/06/2026',
    subscriptionEnd: '28/09/2026',
    overdueDays: 20,
    history: buildInitialHistory(8, 0),
  },
  {
    id: 9,
    name: 'آية محمود',
    plan: 'قواعد البيانات',
    dueAmount: 2000,
    paidAmount: 2000,
    nextPaymentDate: '15/11/2026',
    paymentStatus: 'paid',
    group: 'المستوى الثاني',
    subscriptionStatus: 'active',
    subscriptionStart: '15/09/2026',
    subscriptionEnd: '15/12/2026',
    overdueDays: 0,
    history: buildInitialHistory(9, 2000),
  },
  {
    id: 10,
    name: 'زياد هشام',
    plan: 'هياكل البيانات',
    dueAmount: 2400,
    paidAmount: 600,
    nextPaymentDate: '01/10/2026',
    paymentStatus: 'overdue',
    group: 'المستوى الثاني',
    subscriptionStatus: 'active',
    subscriptionStart: '01/09/2026',
    subscriptionEnd: '01/01/2027',
    overdueDays: 17,
    history: buildInitialHistory(10, 600),
  },
  {
    id: 11,
    name: 'دنيا وائل',
    plan: 'قواعد البيانات',
    dueAmount: 2000,
    paidAmount: 0,
    nextPaymentDate: '24/10/2026',
    paymentStatus: 'unpaid',
    group: 'المستوى الثاني',
    subscriptionStatus: 'cancelled',
    subscriptionStart: '24/09/2026',
    subscriptionEnd: '24/10/2026',
    overdueDays: 0,
    history: buildInitialHistory(11, 0),
  },
];

export const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'TX-2041',
    studentId: 2,
    studentName: 'ليلى حسن',
    amount: 3200,
    method: 'إنستاباي',
    date: '16/10/2026',
    status: 'مكتملة',
  },
  {
    id: 'TX-2042',
    studentId: 5,
    studentName: 'مريم عادل',
    amount: 1200,
    method: 'فودافون كاش',
    date: '15/10/2026',
    status: 'مكتملة',
  },
  {
    id: 'TX-2043',
    studentId: 1,
    studentName: 'محمد عمر يوسف',
    amount: 600,
    method: 'نقدًا',
    date: '14/10/2026',
    status: 'مكتملة',
  },
  {
    id: 'TX-2044',
    studentId: 6,
    studentName: 'يوسف مصطفى',
    amount: 700,
    method: 'تحويل بنكي',
    date: '12/10/2026',
    status: 'معلقة',
  },
  {
    id: 'TX-2045',
    studentId: 10,
    studentName: 'زياد هشام',
    amount: 600,
    method: 'فودافون كاش',
    date: '09/10/2026',
    status: 'مكتملة',
  },
  {
    id: 'TX-2046',
    studentId: 7,
    studentName: 'هدى سمير',
    amount: 900,
    method: 'بطاقة',
    date: '08/10/2026',
    status: 'فاشلة',
  },
  {
    id: 'TX-2047',
    studentId: 9,
    studentName: 'آية محمود',
    amount: 2000,
    method: 'إنستاباي',
    date: '06/10/2026',
    status: 'مكتملة',
  },
  {
    id: 'TX-2048',
    studentId: 0,
    studentName: 'سارة خالد',
    amount: 900,
    method: 'نقدًا',
    date: '03/10/2026',
    status: 'مستردة',
  },
];

export const MONTHLY_REVENUE_SERIES: MonthlyRevenuePoint[] = [
  { month: 'مايو', currentYear: 38400, previousYear: 30100 },
  { month: 'يونيو', currentYear: 41200, previousYear: 33800 },
  { month: 'يوليو', currentYear: 36800, previousYear: 32500 },
  { month: 'أغسطس', currentYear: 44500, previousYear: 37900 },
  { month: 'سبتمبر', currentYear: 52300, previousYear: 41200 },
  { month: 'أكتوبر', currentYear: 58900, previousYear: 46800, isCurrent: true },
];

export const FINANCE_SUMMARY_BY_MONTH: Record<FinanceMonthKey, FinanceSummaryMetrics> = {
  'أكتوبر ٢٠٢٦': {
    monthlyRevenue: 58900,
    expectedRevenue: 71500,
    growthRateLabel: '١٢٫٦٪',
    growthAmountLabel: '↑ ٦٬٦٠٠ ج.م',
    monthComparisonLabel: '١٢٫٦٪ عن سبتمبر',
  },
  'سبتمبر ٢٠٢٦': {
    monthlyRevenue: 52300,
    expectedRevenue: 64000,
    growthRateLabel: '١٧٫٥٪',
    growthAmountLabel: '↑ ٧٬٨٠٠ ج.م',
    monthComparisonLabel: '١٧٫٥٪ عن أغسطس',
  },
  'أغسطس ٢٠٢٦': {
    monthlyRevenue: 44500,
    expectedRevenue: 54000,
    growthRateLabel: '٢٠٫٩٪',
    growthAmountLabel: '↑ ٧٬٧٠٠ ج.م',
    monthComparisonLabel: '٢٠٫٩٪ عن يوليو',
  },
};

export const TEACHER_PROFILE: TeacherProfile = {
  name: 'أحمد منصور',
  initials: 'أم',
  role: 'معلّم',
  email: 'ahmed.mansour@debugz.academy',
  academy: 'DebugZ Academy',
  term: 'لوحة المعلّم · الفصل الدراسي الأول ٢٠٢٦',
};

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n1',
    title: 'دفعة جديدة مكتملة',
    description: 'سجّلت ليلى حسن دفعة بقيمة ٣٬٢٠٠ ج.م عبر إنستاباي.',
    time: 'منذ ١٥ دقيقة',
    read: false,
    type: 'payment',
  },
  {
    id: 'n2',
    title: 'تنبيه تأخر سداد',
    description: 'كريم أشرف متأخر ٢٠ يومًا عن سداد باقة تطوير الويب.',
    time: 'منذ ساعتين',
    read: false,
    type: 'overdue',
  },
  {
    id: 'n3',
    title: 'تذكير باقة قيد الانتظار',
    description: 'اشتراك عمر طارق في أساسيات بايثون بانتظار التفعيل.',
    time: 'أمس',
    read: true,
    type: 'system',
  },
];

export const PORTAL_STUDENTS: PortalStudent[] = [
  { id: 0, name: 'سارة خالد', group: 'المبتدئين', course: 'أساسيات بايثون', attendanceRate: 96, quizAverage: 92, status: 'متفوق', phone: '01012345601' },
  { id: 1, name: 'محمد عمر يوسف', group: 'المستوى الثاني', course: 'هياكل البيانات', attendanceRate: 88, quizAverage: 84, status: 'نشط', phone: '01012345602' },
  { id: 2, name: 'ليلى حسن', group: 'مجموعة الويب', course: 'تطوير الويب', attendanceRate: 98, quizAverage: 95, status: 'متفوق', phone: '01012345603' },
  { id: 3, name: 'عمر طارق', group: 'المبتدئين', course: 'أساسيات بايثون', attendanceRate: 76, quizAverage: 71, status: 'يحتاج متابعة', phone: '01012345604' },
  { id: 4, name: 'نور الدين إبراهيم', group: 'مجموعة الويب', course: 'تطوير الويب', attendanceRate: 82, quizAverage: 79, status: 'نشط', phone: '01012345605' },
  { id: 5, name: 'مريم عادل', group: 'المستوى الثاني', course: 'هياكل البيانات', attendanceRate: 94, quizAverage: 91, status: 'متفوق', phone: '01012345606' },
  { id: 6, name: 'يوسف مصطفى', group: 'مجموعة الأمن', course: 'الأمن السيبراني', attendanceRate: 90, quizAverage: 86, status: 'نشط', phone: '01012345607' },
  { id: 7, name: 'هدى سمير', group: 'المبتدئين', course: 'أساسيات بايثون', attendanceRate: 92, quizAverage: 88, status: 'نشط', phone: '01012345608' },
];

export const STUDENT_GROUPS: StudentGroup[] = [
  { id: 'G-1', name: 'المبتدئين', course: 'أساسيات بايثون', studentsCount: 18, schedule: 'السبت والثلاثاء · ٦:٠٠ م', level: 'مبتدئ', progress: 72 },
  { id: 'G-2', name: 'المستوى الثاني', course: 'هياكل البيانات', studentsCount: 15, schedule: 'الأحد والأربعاء · ٧:٣٠ م', level: 'متوسط', progress: 64 },
  { id: 'G-3', name: 'مجموعة الويب', course: 'تطوير الويب', studentsCount: 22, schedule: 'الإثنين والخميس · ٨:٠٠ م', level: 'متقدم', progress: 58 },
  { id: 'G-4', name: 'مجموعة الأمن', course: 'الأمن السيبراني', studentsCount: 12, schedule: 'الجمعة · ٤:٠٠ م', level: 'متخصص', progress: 45 },
];

export const COURSES_LIST: CourseItem[] = [
  { id: 'C-101', title: 'أساسيات بايثون', level: 'مبتدئ', lessonsCount: 24, enrolledCount: 34, priceEgp: 1800, status: 'منشورة' },
  { id: 'C-102', title: 'هياكل البيانات', level: 'متوسط', lessonsCount: 28, enrolledCount: 26, priceEgp: 2400, status: 'منشورة' },
  { id: 'C-103', title: 'تطوير الويب', level: 'متقدم', lessonsCount: 36, enrolledCount: 29, priceEgp: 3200, status: 'منشورة' },
  { id: 'C-104', title: 'الأمن السيبراني', level: 'متخصص', lessonsCount: 20, enrolledCount: 14, priceEgp: 2800, status: 'منشورة' },
  { id: 'C-105', title: 'قواعد البيانات', level: 'متوسط', lessonsCount: 18, enrolledCount: 21, priceEgp: 2000, status: 'مسودة' },
];

export const LESSONS_LIST: LessonItem[] = [
  { id: 'L-1', title: 'الحلقات التكرارية والدوال في بايثون', course: 'أساسيات بايثون', durationMin: 55, status: 'مكتمل', date: '15/10/2026' },
  { id: 'L-2', title: 'الأشجار الثنائية وخوارزميات البحث', course: 'هياكل البيانات', durationMin: 70, status: 'مكتمل', date: '16/10/2026' },
  { id: 'L-3', title: 'إدارة الحالة في React و TypeScript', course: 'تطوير الويب', durationMin: 80, status: 'مجدول', date: '19/10/2026' },
  { id: 'L-4', title: 'اختبار اختراق تطبيقات الويب OWASP', course: 'الأمن السيبراني', durationMin: 65, status: 'مجدول', date: '20/10/2026' },
];

export const QUIZZES_LIST: QuizItem[] = [
  { id: 'Q-1', title: 'اختبار أساسيات المتغيرات والشروط', course: 'أساسيات بايثون', questionsCount: 15, submissionsCount: 31, averageScore: 87, dueDate: '20/10/2026', status: 'نشط' },
  { id: 'Q-2', title: 'تقييم القوائم المرتبطة والمكدس', course: 'هياكل البيانات', questionsCount: 20, submissionsCount: 24, averageScore: 81, dueDate: '22/10/2026', status: 'نشط' },
  { id: 'Q-3', title: 'تحدي بناء واجهات REST API', course: 'تطوير الويب', questionsCount: 12, submissionsCount: 27, averageScore: 89, dueDate: '12/10/2026', status: 'مغلق' },
];

export const QUESTION_BANK: QuestionBankItem[] = [
  { id: 'QB-1', question: 'ما التعقيد الزمني لعملية البحث الثنائي في مصفوفة مرتبة؟', topic: 'هياكل البيانات', difficulty: 'سهل', type: 'اختيار من متعدد' },
  { id: 'QB-2', question: 'كيف تمنع هجوم SQL Injection عند التعامل مع قواعد البيانات؟', topic: 'الأمن السيبراني', difficulty: 'متوسط', type: 'اختيار من متعدد' },
  { id: 'QB-3', question: 'اكتب دالة بايثون تعيد أكبر عنصرين في قائمة دون استخدام sort().', topic: 'أساسيات بايثون', difficulty: 'متوسط', type: 'كتابة كود' },
  { id: 'QB-4', question: 'يؤدي استخدام React.memo دائمًا إلى تسريع جميع المكونات.', topic: 'تطوير الويب', difficulty: 'صعب', type: 'صح أو خطأ' },
];

export const STUDENT_MISTAKES: StudentMistakeItem[] = [
  { id: 'M-1', studentName: 'عمر طارق', topic: 'الحلقات التكرارية', questionSummary: 'خطأ في شرط التوقف داخل while loop', occurrences: 4, severity: 'مرتفعة' },
  { id: 'M-2', studentName: 'نور الدين إبراهيم', topic: 'React Hooks', questionSummary: 'عدم تمرير مصفوفة الاعتماديات في useEffect', occurrences: 3, severity: 'مرتفعة' },
  { id: 'M-3', studentName: 'محمد عمر يوسف', topic: 'المؤشرات والعقد', questionSummary: 'فقدان المرجع عند حذف عقدة وسطى في Linked List', occurrences: 2, severity: 'متوسطة' },
];

export const ATTENDANCE_LIST: AttendanceRecord[] = [
  { id: 'A-1', studentName: 'سارة خالد', group: 'المبتدئين', date: '17/10/2026', status: 'حاضر' },
  { id: 'A-2', studentName: 'ليلى حسن', group: 'مجموعة الويب', date: '17/10/2026', status: 'حاضر' },
  { id: 'A-3', studentName: 'عمر طارق', group: 'المبتدئين', date: '17/10/2026', status: 'متأخر' },
  { id: 'A-4', studentName: 'كريم أشرف', group: 'مجموعة الويب', date: '17/10/2026', status: 'غائب' },
  { id: 'A-5', studentName: 'مريم عادل', group: 'المستوى الثاني', date: '16/10/2026', status: 'حاضر' },
];

export const ACHIEVEMENTS_LIST: AchievementBadge[] = [
  { id: 'B-1', title: 'بطل الخوارزميات', description: 'إتمام ٥ اختبارات متتالية بدرجة تفوق ٩٠٪', recipientsCount: 9, category: 'البرمجة' },
  { id: 'B-2', title: 'الحضور المثالي', description: 'الالتزام بالحضور الكامل طوال الشهر', recipientsCount: 14, category: 'الانضباط' },
  { id: 'B-3', title: 'أسرع مصحّح أخطاء', description: 'حل ٥٠ مسألة برمجية بدون أخطاء متكررة', recipientsCount: 6, category: 'الممارسة' },
];
