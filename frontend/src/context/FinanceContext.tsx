import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { financeService } from '@/services/financeService';
import type {
  FinanceMonthKey,
  FinanceSummaryMetrics,
  MonthlyRevenuePoint,
  RecordPaymentPayload,
  StudentFinanceRecord,
  TransactionRecord,
} from '@/types/finance';
import { useToast } from '@/context/ToastContext';
import { formatArabicNumber, formatTodayDmy } from '@/utils/formatters';

interface FinanceContextValue {
  month: FinanceMonthKey;
  setMonth: (m: FinanceMonthKey) => void;
  students: StudentFinanceRecord[];
  transactions: TransactionRecord[];
  monthlySeries: MonthlyRevenuePoint[];
  summary: FinanceSummaryMetrics;
  globalSearch: string;
  setGlobalSearch: (q: string) => void;
  loading: boolean;
  error: string | null;
  submittingPayment: boolean;
  selectedStudentId: number | null;
  openProfileDrawer: (studentId: number) => void;
  closeProfileDrawer: () => void;
  paymentModalStudentId: number | null;
  isPaymentModalOpen: boolean;
  openPaymentModal: (studentId?: number | null) => void;
  closePaymentModal: () => void;
  recordPayment: (payload: RecordPaymentPayload) => Promise<boolean>;
  sendReminder: (student: StudentFinanceRecord) => Promise<void>;
  refreshFinanceData: () => Promise<void>;
}

const FinanceContext = createContext<FinanceContextValue | undefined>(undefined);

const DEFAULT_SUMMARY: FinanceSummaryMetrics = {
  monthlyRevenue: 58900,
  expectedRevenue: 71500,
  growthRateLabel: '١٢٫٦٪',
  growthAmountLabel: '↑ ٦٬٦٠٠ ج.م',
  monthComparisonLabel: '١٢٫٦٪ عن سبتمبر',
};

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const { showToast } = useToast();
  const [month, setMonth] = useState<FinanceMonthKey>('أكتوبر ٢٠٢٦');
  const [students, setStudents] = useState<StudentFinanceRecord[]>([]);
  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [monthlySeries, setMonthlySeries] = useState<MonthlyRevenuePoint[]>([]);
  const [summary, setSummary] = useState<FinanceSummaryMetrics>(DEFAULT_SUMMARY);
  const [globalSearch, setGlobalSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submittingPayment, setSubmittingPayment] = useState(false);

  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentModalStudentId, setPaymentModalStudentId] = useState<number | null>(null);

  const loadData = useCallback(async (activeMonth: FinanceMonthKey) => {
    setLoading(true);
    setError(null);
    try {
      const response = await financeService.getDashboardData(activeMonth);
      setStudents(response.data.students);
      setTransactions(response.data.transactions);
      setMonthlySeries(response.data.monthlySeries);
      setSummary(response.data.summary);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'حدث خطأ أثناء تحميل البيانات المالية.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData(month);
  }, [month, loadData]);

  const openProfileDrawer = useCallback((studentId: number) => {
    setSelectedStudentId(studentId);
  }, []);

  const closeProfileDrawer = useCallback(() => {
    setSelectedStudentId(null);
  }, []);

  const openPaymentModal = useCallback((studentId: number | null = null) => {
    setPaymentModalStudentId(studentId);
    setIsPaymentModalOpen(true);
  }, []);

  const closePaymentModal = useCallback(() => {
    setIsPaymentModalOpen(false);
    setPaymentModalStudentId(null);
  }, []);

  const recordPayment = useCallback(
    async (payload: RecordPaymentPayload): Promise<boolean> => {
      const target = students.find((s) => s.id === payload.studentId);
      if (!target) {
        showToast('الطالب المحدد غير موجود');
        return false;
      }

      const remaining = target.dueAmount - target.paidAmount;
      const appliedAmount = Math.min(payload.amount, remaining);

      if (appliedAmount <= 0) {
        showToast('هذا الطالب لا توجد عليه مستحقات');
        return false;
      }

      setSubmittingPayment(true);
      try {
        await financeService.recordPayment({
          ...payload,
          amount: appliedAmount,
        });

        const txId = `TX-${2050 + transactions.length}`;
        const today = formatTodayDmy();

        setStudents((prev) =>
          prev.map((student) => {
            if (student.id !== payload.studentId) return student;
            const newPaid = student.paidAmount + appliedAmount;
            const isFullyPaid = newPaid >= student.dueAmount;
            return {
              ...student,
              paidAmount: newPaid,
              paymentStatus: isFullyPaid
                ? 'paid'
                : student.paymentStatus === 'overdue'
                  ? 'overdue'
                  : 'partial',
              overdueDays: isFullyPaid ? 0 : student.overdueDays,
              subscriptionStatus:
                isFullyPaid && student.subscriptionStatus === 'pending'
                  ? 'active'
                  : student.subscriptionStatus,
              history: [
                {
                  id: txId,
                  amount: appliedAmount,
                  method: payload.method,
                  date: today,
                  status: 'مكتملة',
                  note: payload.note,
                },
                ...student.history,
              ],
            };
          }),
        );

        setTransactions((prev) => [
          {
            id: txId,
            studentId: target.id,
            studentName: target.name,
            amount: appliedAmount,
            method: payload.method,
            date: today,
            status: 'مكتملة',
            note: payload.note,
          },
          ...prev,
        ]);

        showToast(`تم تسجيل دفعة ${formatArabicNumber(appliedAmount)} ج.م لـ ${target.name}`);
        closePaymentModal();
        return true;
      } catch {
        showToast('تعذر تسجيل الدفعة، يرجى المحاولة مجددًا');
        return false;
      } finally {
        setSubmittingPayment(false);
      }
    },
    [students, transactions.length, showToast, closePaymentModal],
  );

  const sendReminder = useCallback(
    async (student: StudentFinanceRecord) => {
      try {
        await financeService.sendPaymentReminder(student.id, student.name);
        showToast(`تم إرسال تذكير إلى ${student.name}`);
      } catch {
        showToast('تعذر إرسال التذكير');
      }
    },
    [showToast],
  );

  const refreshFinanceData = useCallback(async () => {
    await loadData(month);
  }, [loadData, month]);

  return (
    <FinanceContext.Provider
      value={{
        month,
        setMonth,
        students,
        transactions,
        monthlySeries,
        summary,
        globalSearch,
        setGlobalSearch,
        loading,
        error,
        submittingPayment,
        selectedStudentId,
        openProfileDrawer,
        closeProfileDrawer,
        paymentModalStudentId,
        isPaymentModalOpen,
        openPaymentModal,
        closePaymentModal,
        recordPayment,
        sendReminder,
        refreshFinanceData,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within FinanceProvider');
  }
  return context;
}
