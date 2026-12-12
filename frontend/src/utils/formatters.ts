import type {
  PaymentMethod,
  PaymentStatus,
  SubscriptionStatus,
  TransactionStatus,
} from '@/types/finance';

const EASTERN_ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'] as const;

export function formatArabicNumber(value: number): string {
  return Number(value).toLocaleString('ar-EG');
}

export function toEasternDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => EASTERN_ARABIC_DIGITS[Number(digit)] ?? digit);
}

export function getInitials(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0] ?? '')
    .join(' ');
}

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  paid: 'مدفوع',
  partial: 'مدفوع جزئيًا',
  unpaid: 'غير مدفوع',
  overdue: 'متأخر',
  active: 'اشتراك نشط',
};

export const PAYMENT_STATUS_DONUT_COLORS: Record<PaymentStatus, string> = {
  paid: '#167454',
  partial: '#B45309',
  unpaid: '#A8BAD2',
  overdue: '#C62828',
  active: '#4167A8',
};

export const SUBSCRIPTION_STATUS_MAP: Record<
  SubscriptionStatus,
  { label: string; tone: PaymentStatus }
> = {
  active: { label: 'نشط', tone: 'paid' },
  expired: { label: 'منتهي', tone: 'overdue' },
  pending: { label: 'قيد الانتظار', tone: 'partial' },
  cancelled: { label: 'ملغي', tone: 'unpaid' },
};

export const TRANSACTION_STATUS_TONE: Record<TransactionStatus, PaymentStatus> = {
  مكتملة: 'paid',
  معلقة: 'partial',
  فاشلة: 'overdue',
  مستردة: 'unpaid',
};

export const PAYMENT_METHODS: PaymentMethod[] = [
  'فودافون كاش',
  'إنستاباي',
  'تحويل بنكي',
  'نقدًا',
  'بطاقة',
];

export function formatTodayDmy(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}
