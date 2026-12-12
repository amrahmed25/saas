import { Link } from 'react-router-dom';
import { ArrowUpLeft, BookOpen, Calendar, ClipboardCheck, Users, Wallet } from 'lucide-react';
import { CurrencyText } from '@/components/common/CurrencyText';
import { StatusChip } from '@/components/common/StatusChip';
import { useFinance } from '@/context/FinanceContext';
import { COURSES_LIST, LESSONS_LIST, PORTAL_STUDENTS, STUDENT_GROUPS } from '@/services/mockData';
import { formatArabicNumber, toEasternDigits } from '@/utils/formatters';

export function OverviewPage() {
  const { students, summary } = useFinance();
  const overdueStudents = students.filter((s) => s.paymentStatus === 'overdue');

  return (
    <div>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <h2>مرحبًا بك، أستاذ أحمد منصور</h2>
          <p>ملخص سريع لأداء المجموعات والدورات والحالة المالية لهذا الأسبوع.</p>
        </div>
        <Link to="/finance" className="dz-btn pri" style={{ textDecoration: 'none' }}>
          <Wallet size={16} />
          لوحة المالية
        </Link>
      </div>

      <section className="kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="dz-card kpi-card">
          <div className="kpi-top">
            <span>إجمالي الطلاب</span>
            <span className="kpi-ico" style={{ background: 'color-mix(in srgb, var(--active) 14%, transparent)', color: 'var(--active)' }}>
              <Users size={18} />
            </span>
          </div>
          <div className="kpi-val">{formatArabicNumber(PORTAL_STUDENTS.length)}</div>
          <span className="kpi-delta" style={{ color: 'var(--paid)' }}>في {formatArabicNumber(STUDENT_GROUPS.length)} مجموعات نشطة</span>
        </div>

        <div className="dz-card kpi-card">
          <div className="kpi-top">
            <span>الدورات النشطة</span>
            <span className="kpi-ico" style={{ background: 'color-mix(in srgb, var(--or) 14%, transparent)', color: 'var(--or)' }}>
              <BookOpen size={18} />
            </span>
          </div>
          <div className="kpi-val">{formatArabicNumber(COURSES_LIST.length)}</div>
          <span className="kpi-delta" style={{ color: 'var(--mut)' }}>الفصل الدراسي الأول</span>
        </div>

        <div className="dz-card kpi-card">
          <div className="kpi-top">
            <span>إيرادات الشهر</span>
            <span className="kpi-ico" style={{ background: 'color-mix(in srgb, var(--paid) 14%, transparent)', color: 'var(--paid)' }}>
              <Wallet size={18} />
            </span>
          </div>
          <div className="kpi-val">
            <CurrencyText amount={summary.monthlyRevenue} />
          </div>
          <span className="kpi-delta" style={{ color: 'var(--paid)' }}>{summary.monthComparisonLabel}</span>
        </div>

        <div className="dz-card kpi-card">
          <div className="kpi-top">
            <span>نسبة الحضور</span>
            <span className="kpi-ico" style={{ background: 'color-mix(in srgb, var(--partial) 14%, transparent)', color: 'var(--partial)' }}>
              <Calendar size={18} />
            </span>
          </div>
          <div className="kpi-val">٩٠٪</div>
          <span className="kpi-delta" style={{ color: 'var(--paid)' }}>التزام مرتفع هذا الأسبوع</span>
        </div>
      </section>

      <section className="charts-grid" style={{ gridTemplateColumns: '1.2fr 1fr' }}>
        <div className="dz-card">
          <div className="card-head">
            <div>
              <h3>الدروس القادمة</h3>
              <p>أحدث الحصص المجدولة والمكتملة</p>
            </div>
            <Link to="/lessons" className="dz-btn sm" style={{ textDecoration: 'none' }}>
              عرض الكل
              <ArrowUpLeft size={14} />
            </Link>
          </div>
          <ul className="timeline-list">
            {LESSONS_LIST.map((lesson) => (
              <li key={lesson.id}>
                <div>
                  <b>{lesson.title}</b>
                  <small>{lesson.course}</small>
                </div>
                <div style={{ textAlign: 'end' }}>
                  <span>{toEasternDigits(lesson.date)}</span>
                  <small>{formatArabicNumber(lesson.durationMin)} دقيقة</small>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="dz-card">
          <div className="card-head">
            <div>
              <h3>مستحقات تحتاج متابعة</h3>
              <p>طلاب متأخرون عن السداد</p>
            </div>
            <Link to="/finance" className="dz-btn sm" style={{ textDecoration: 'none' }}>
              <ClipboardCheck size={14} />
              إدارة المستحقات
            </Link>
          </div>
          <ul className="timeline-list">
            {overdueStudents.map((student) => (
              <li key={student.id}>
                <div>
                  <b>{student.name}</b>
                  <small>{student.plan}</small>
                </div>
                <div style={{ textAlign: 'end' }}>
                  <StatusChip tone="overdue" />
                  <small style={{ color: 'var(--overdue)', marginTop: 4 }}>
                    متبقي {formatArabicNumber(student.dueAmount - student.paidAmount)} ج.م
                  </small>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
