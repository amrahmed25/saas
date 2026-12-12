import type { StudentFinanceRecord, TransactionRecord } from '@/types/finance';
import { PAYMENT_STATUS_LABELS, SUBSCRIPTION_STATUS_MAP } from '@/utils/formatters';

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export const exportService = {
  exportStudentsExcelCsv(students: StudentFinanceRecord[], filenamePrefix = 'debugz-finance') {
    const headers = [
      'الطالب',
      'المجموعة',
      'باقة الاشتراك',
      'المستحق (ج.م)',
      'المدفوع (ج.م)',
      'المتبقي (ج.م)',
      'حالة الدفع',
      'حالة الاشتراك',
      'الدفعة القادمة',
    ];

    const rows = students.map((student) => [
      student.name,
      student.group,
      student.plan,
      student.dueAmount,
      student.paidAmount,
      student.dueAmount - student.paidAmount,
      PAYMENT_STATUS_LABELS[student.paymentStatus],
      SUBSCRIPTION_STATUS_MAP[student.subscriptionStatus].label,
      student.nextPaymentDate,
    ]);

    const csvContent =
      '\uFEFF' +
      [headers, ...rows]
        .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
        .join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    downloadBlob(blob, `${filenamePrefix}.csv`);
  },

  exportTransactionsCsv(transactions: TransactionRecord[], filenamePrefix = 'debugz-transactions') {
    const headers = ['رقم العملية', 'الطالب', 'المبلغ (ج.م)', 'طريقة الدفع', 'التاريخ', 'الحالة'];
    const rows = transactions.map((tx) => [
      tx.id,
      tx.studentName,
      tx.amount,
      tx.method,
      tx.date,
      tx.status,
    ]);

    const csvContent =
      '\uFEFF' +
      [headers, ...rows]
        .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
        .join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    downloadBlob(blob, `${filenamePrefix}.csv`);
  },

  triggerPrintPdf() {
    window.print();
  },
};
