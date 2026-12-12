import { Avatar } from '@/components/common/Avatar';
import type { StudentFinanceRecord } from '@/types/finance';

export function StudentCell({ student }: { student: StudentFinanceRecord }) {
  return (
    <div className="student-cell">
      <Avatar name={student.name} size="sm" />
      <div>
        <b>{student.name}</b>
        <small>{student.group}</small>
      </div>
    </div>
  );
}
