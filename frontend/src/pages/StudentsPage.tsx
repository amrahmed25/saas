import { useEffect, useMemo, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { Avatar } from '@/components/common/Avatar';
import { LoadingState } from '@/components/common/StateViews';
import { StatusChip } from '@/components/common/StatusChip';
import { useToast } from '@/context/ToastContext';
import { portalService } from '@/services/portalService';
import type { PortalStudent } from '@/types/portal';
import { formatArabicNumber } from '@/utils/formatters';

export function StudentsPage() {
  const { showToast } = useToast();
  const [students, setStudents] = useState<PortalStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const [newName, setNewName] = useState('');
  const [newGroup, setNewGroup] = useState('المبتدئين');
  const [newCourse, setNewCourse] = useState('أساسيات بايثون');
  const [newPhone, setNewPhone] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    void portalService.getStudents().then((res) => {
      setStudents(res.data);
      setLoading(false);
    });
  }, []);

  const groups = useMemo(() => Array.from(new Set(students.map((s) => s.group))), [students]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter(
      (s) =>
        (!q || s.name.toLowerCase().includes(q) || s.course.toLowerCase().includes(q)) &&
        (!groupFilter || s.group === groupFilter),
    );
  }, [students, query, groupFilter]);

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) {
      setFormError('يرجى إدخال اسم الطالب.');
      return;
    }
    const created: PortalStudent = {
      id: Date.now(),
      name: newName.trim(),
      group: newGroup,
      course: newCourse,
      attendanceRate: 100,
      quizAverage: 0,
      status: 'نشط',
      phone: newPhone.trim() || '01000000000',
    };
    setStudents((prev) => [created, ...prev]);
    setModalOpen(false);
    setNewName('');
    setNewPhone('');
    setFormError('');
    showToast(`تمت إضافة الطالب ${created.name}`);
  };

  if (loading) return <LoadingState />;

  return (
    <div>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <h2>قائمة الطلاب</h2>
          <p>متابعة بيانات الطلاب المسجلين ومستوى الحضور والاختبارات.</p>
        </div>
        <button type="button" className="dz-btn pri" onClick={() => setModalOpen(true)}>
          <Plus size={16} />
          إضافة طالب
        </button>
      </div>

      <div className="toolbar">
        <label className="search-box" style={{ width: 260 }}>
          <Search size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث باسم الطالب أو الدورة..."
          />
        </label>
        <select className="dz-select" value={groupFilter} onChange={(e) => setGroupFilter(e.target.value)}>
          <option value="">كل المجموعات</option>
          {groups.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div className="dz-card">
        <div className="table-wrap">
          <table className="dz-table">
            <thead>
              <tr>
                <th>الطالب</th>
                <th>الدورة</th>
                <th>الحضور</th>
                <th>متوسط الاختبارات</th>
                <th>الحالة</th>
                <th>الهاتف</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((student) => {
                const tone =
                  student.status === 'متفوق'
                    ? 'paid'
                    : student.status === 'يحتاج متابعة'
                      ? 'partial'
                      : 'active';
                return (
                  <tr key={student.id}>
                    <td>
                      <div className="student-cell">
                        <Avatar name={student.name} size="sm" />
                        <div>
                          <b>{student.name}</b>
                          <small>{student.group}</small>
                        </div>
                      </div>
                    </td>
                    <td>{student.course}</td>
                    <td>{formatArabicNumber(student.attendanceRate)}٪</td>
                    <td>{formatArabicNumber(student.quizAverage)}٪</td>
                    <td>
                      <StatusChip tone={tone} label={student.status} />
                    </td>
                    <td dir="ltr" style={{ textAlign: 'end' }}>
                      {student.phone}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.target === e.currentTarget && setModalOpen(false)}
        >
          <form className="modal-dialog" onSubmit={handleAddStudent}>
            <h3>
              <span>إضافة طالب جديد</span>
              <button type="button" className="icon-btn" onClick={() => setModalOpen(false)}>
                <X size={18} />
              </button>
            </h3>
            <label className="field-label">
              <span>اسم الطالب</span>
              <input
                className="field-control"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="مثال: حسام الدين طارق"
              />
            </label>
            <label className="field-label">
              <span>المجموعة</span>
              <select className="field-control" value={newGroup} onChange={(e) => setNewGroup(e.target.value)}>
                <option>المبتدئين</option>
                <option>المستوى الثاني</option>
                <option>مجموعة الويب</option>
                <option>مجموعة الأمن</option>
              </select>
            </label>
            <label className="field-label">
              <span>الدورة</span>
              <select className="field-control" value={newCourse} onChange={(e) => setNewCourse(e.target.value)}>
                <option>أساسيات بايثون</option>
                <option>هياكل البيانات</option>
                <option>تطوير الويب</option>
                <option>الأمن السيبراني</option>
              </select>
            </label>
            <label className="field-label">
              <span>رقم الهاتف</span>
              <input
                className="field-control"
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="01012345678"
              />
            </label>
            {formError && (
              <p style={{ color: 'var(--overdue)', fontSize: 12, fontWeight: 700 }}>{formError}</p>
            )}
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="submit" className="dz-btn pri" style={{ flex: 1, justifyContent: 'center' }}>
                حفظ الطالب
              </button>
              <button type="button" className="dz-btn" onClick={() => setModalOpen(false)}>
                إلغاء
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
