import { useMemo, useState } from 'react';
import { CurrencyText } from '@/components/common/CurrencyText';
import { StatusChip } from '@/components/common/StatusChip';
import type { PaymentMethod, TransactionRecord, TransactionStatus } from '@/types/finance';
import {
  PAYMENT_METHODS,
  toEasternDigits,
  TRANSACTION_STATUS_TONE,
} from '@/utils/formatters';

interface TransactionsTabProps {
  transactions: TransactionRecord[];
  searchQuery: string;
}

const TRANSACTION_STATUSES: TransactionStatus[] = ['مكتملة', 'معلقة', 'فاشلة', 'مستردة'];

export function TransactionsTab({ transactions, searchQuery }: TransactionsTabProps) {
  const [methodFilter, setMethodFilter] = useState<PaymentMethod | ''>('');
  const [statusFilter, setStatusFilter] = useState<TransactionStatus | ''>('');

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return transactions.filter((tx) => {
      const matchesQuery =
        !query ||
        tx.studentName.toLowerCase().includes(query) ||
        tx.id.toLowerCase().includes(query);
      const matchesMethod = !methodFilter || tx.method === methodFilter;
      const matchesStatus = !statusFilter || tx.status === statusFilter;
      return matchesQuery && matchesMethod && matchesStatus;
    });
  }, [transactions, searchQuery, methodFilter, statusFilter]);

  return (
    <div>
      <div className="toolbar">
        <select
          className="dz-select"
          value={methodFilter}
          onChange={(e) => setMethodFilter(e.target.value as PaymentMethod | '')}
          aria-label="تصفية حسب طريقة الدفع"
        >
          <option value="">كل الطرق</option>
          {PAYMENT_METHODS.map((method) => (
            <option key={method} value={method}>
              {method}
            </option>
          ))}
        </select>

        <select
          className="dz-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as TransactionStatus | '')}
          aria-label="تصفية حسب حالة العملية"
        >
          <option value="">كل الحالات</option>
          {TRANSACTION_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="dz-card">
        <div className="table-wrap">
          <table className="dz-table">
            <thead>
              <tr>
                <th>رقم العملية</th>
                <th>الطالب</th>
                <th>المبلغ</th>
                <th>طريقة الدفع</th>
                <th>التاريخ</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: 40, color: 'var(--mut)' }}>
                    لا توجد معاملات مطابقة
                  </td>
                </tr>
              ) : (
                filtered.map((tx) => (
                  <tr key={tx.id}>
                    <td>
                      <b>{tx.id}</b>
                    </td>
                    <td>{tx.studentName}</td>
                    <td className="rem-val">
                      <CurrencyText amount={tx.amount} />
                    </td>
                    <td>{tx.method}</td>
                    <td>{toEasternDigits(tx.date)}</td>
                    <td>
                      <StatusChip tone={TRANSACTION_STATUS_TONE[tx.status]} label={tx.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
