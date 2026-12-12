import { Search } from 'lucide-react';
import type { PaymentStatus } from '@/types/finance';
import { PAYMENT_STATUS_LABELS } from '@/utils/formatters';

interface StudentFilterToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  groupFilter: string;
  onGroupChange: (value: string) => void;
  statusFilter: PaymentStatus | '';
  onStatusChange: (value: PaymentStatus | '') => void;
  groups: string[];
}

export function StudentFilterToolbar({
  searchQuery,
  onSearchChange,
  groupFilter,
  onGroupChange,
  statusFilter,
  onStatusChange,
  groups,
}: StudentFilterToolbarProps) {
  return (
    <div className="toolbar">
      <label className="search-box" style={{ width: 260 }}>
        <Search size={18} strokeWidth={1.7} />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="ابحث باسم الطالب..."
          aria-label="ابحث باسم الطالب"
        />
      </label>

      <select
        className="dz-select"
        value={groupFilter}
        onChange={(e) => onGroupChange(e.target.value)}
        aria-label="تصفية حسب المجموعة"
      >
        <option value="">كل المجموعات</option>
        {groups.map((group) => (
          <option key={group} value={group}>
            {group}
          </option>
        ))}
      </select>

      <select
        className="dz-select"
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value as PaymentStatus | '')}
        aria-label="تصفية حسب الحالة"
      >
        <option value="">كل الحالات</option>
        {(Object.keys(PAYMENT_STATUS_LABELS) as PaymentStatus[]).map((key) => (
          <option key={key} value={key}>
            {PAYMENT_STATUS_LABELS[key]}
          </option>
        ))}
      </select>
    </div>
  );
}
