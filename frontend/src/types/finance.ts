export type PaymentStatus = 'paid' | 'partial' | 'unpaid' | 'overdue' | 'active';
export type SubscriptionStatus = 'active' | 'expired' | 'pending' | 'cancelled';
export type TransactionStatus = 'مكتملة' | 'معلقة' | 'فاشلة' | 'مستردة';
export type PaymentMethod =
  | 'فودافون كاش'
  | 'إنستاباي'
  | 'تحويل بنكي'
  | 'نقدًا'
  | 'بطاقة';

export type FinanceMonthKey = 'أكتوبر ٢٠٢٦' | 'سبتمبر ٢٠٢٦' | 'أغسطس ٢٠٢٦';

export interface PaymentHistoryItem {
  id: string;
  amount: number;
  method: PaymentMethod;
  date: string;
  status: TransactionStatus;
  note?: string;
}

export interface StudentFinanceRecord {
  id: number;
  name: string;
  plan: string;
  dueAmount: number;
  paidAmount: number;
  nextPaymentDate: string;
  paymentStatus: PaymentStatus;
  group: string;
  subscriptionStatus: SubscriptionStatus;
  subscriptionStart: string;
  subscriptionEnd: string;
  overdueDays: number;
  history: PaymentHistoryItem[];
}

export interface TransactionRecord {
  id: string;
  studentId: number;
  studentName: string;
  amount: number;
  method: PaymentMethod;
  date: string;
  status: TransactionStatus;
  note?: string;
}

export interface MonthlyRevenuePoint {
  month: string;
  currentYear: number;
  previousYear: number;
  isCurrent?: boolean;
}

export interface FinanceSummaryMetrics {
  monthlyRevenue: number;
  expectedRevenue: number;
  growthRateLabel: string;
  growthAmountLabel: string;
  monthComparisonLabel: string;
}

export interface RecordPaymentPayload {
  studentId: number;
  amount: number;
  method: PaymentMethod;
  note?: string;
}

export interface ExportReportPayload {
  format: 'Excel' | 'PDF';
  reportName: string;
  dateFrom?: string;
  dateTo?: string;
}
