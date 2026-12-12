import { apiClient, USE_MOCK_API } from '@/services/apiClient';
import {
  FINANCE_SUMMARY_BY_MONTH,
  INITIAL_FINANCE_STUDENTS,
  INITIAL_TRANSACTIONS,
  MONTHLY_REVENUE_SERIES,
} from '@/services/mockData';
import type { ApiResponse } from '@/types/api';
import type {
  FinanceMonthKey,
  FinanceSummaryMetrics,
  MonthlyRevenuePoint,
  RecordPaymentPayload,
  StudentFinanceRecord,
  TransactionRecord,
} from '@/types/finance';
import { formatTodayDmy } from '@/utils/formatters';

export interface FinanceDashboardPayload {
  students: StudentFinanceRecord[];
  transactions: TransactionRecord[];
  monthlySeries: MonthlyRevenuePoint[];
  summary: FinanceSummaryMetrics;
}

const delay = (ms = 220) => new Promise((resolve) => setTimeout(resolve, ms));

export const financeService = {
  async getDashboardData(month: FinanceMonthKey): Promise<ApiResponse<FinanceDashboardPayload>> {
    if (!USE_MOCK_API) {
      const response = await apiClient.get<ApiResponse<FinanceDashboardPayload>>('/teacher/finance', {
        params: { month },
      });
      return response.data;
    }

    await delay(180);
    return {
      isMock: true,
      data: {
        students: INITIAL_FINANCE_STUDENTS.map((item) => ({
          ...item,
          history: [...item.history],
        })),
        transactions: [...INITIAL_TRANSACTIONS],
        monthlySeries: MONTHLY_REVENUE_SERIES.map((point) => ({
          ...point,
          isCurrent:
            (month === 'أكتوبر ٢٠٢٦' && point.month === 'أكتوبر') ||
            (month === 'سبتمبر ٢٠٢٦' && point.month === 'سبتمبر') ||
            (month === 'أغسطس ٢٠٢٦' && point.month === 'أغسطس'),
        })),
        summary: FINANCE_SUMMARY_BY_MONTH[month],
      },
    };
  },

  async recordPayment(payload: RecordPaymentPayload): Promise<ApiResponse<TransactionRecord>> {
    if (!USE_MOCK_API) {
      const response = await apiClient.post<ApiResponse<TransactionRecord>>(
        '/teacher/finance/payments',
        payload,
      );
      return response.data;
    }

    await delay(160);
    const matchedStudent = INITIAL_FINANCE_STUDENTS.find((s) => s.id === payload.studentId);
    const tx: TransactionRecord = {
      id: `TX-${2050 + Math.floor(Math.random() * 900)}`,
      studentId: payload.studentId,
      studentName: matchedStudent?.name ?? 'طالب',
      amount: payload.amount,
      method: payload.method,
      date: formatTodayDmy(),
      status: 'مكتملة',
      note: payload.note,
    };

    return {
      isMock: true,
      message: 'تم تسجيل الدفعة بنجاح',
      data: tx,
    };
  },

  async sendPaymentReminder(studentId: number, studentName: string): Promise<ApiResponse<null>> {
    if (!USE_MOCK_API) {
      const response = await apiClient.post<ApiResponse<null>>(
        `/teacher/finance/students/${studentId}/reminder`,
      );
      return response.data;
    }

    await delay(120);
    return {
      isMock: true,
      message: `تم إرسال تذكير إلى ${studentName}`,
      data: null,
    };
  },
};
