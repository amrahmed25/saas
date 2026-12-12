export interface PaymentFormValues {
  studentId: number | '';
  amount: string;
  note: string;
}

export interface PaymentValidationResult {
  valid: boolean;
  errors: Partial<Record<'studentId' | 'amount' | 'form', string>>;
}

export function validatePaymentForm(
  values: PaymentFormValues,
  remainingBalance: number,
): PaymentValidationResult {
  const errors: PaymentValidationResult['errors'] = {};

  if (values.studentId === '' || Number.isNaN(Number(values.studentId))) {
    errors.studentId = 'يرجى اختيار الطالب.';
  }

  const numericAmount = Number(values.amount);
  if (!values.amount.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) {
    errors.amount = 'يرجى إدخال مبلغ صحيح أكبر من صفر.';
  } else if (remainingBalance <= 0) {
    errors.form = 'هذا الطالب لا توجد عليه مستحقات متبقية.';
  } else if (numericAmount > remainingBalance) {
    errors.amount = `المبلغ المدخل يتجاوز المتبقي المستحق (${remainingBalance.toLocaleString('ar-EG')} ج.م).`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateDateRange(dateFrom: string, dateTo: string): string | null {
  if (!dateFrom || !dateTo) {
    return 'يرجى تحديد تاريخ البداية وتاريخ النهاية.';
  }
  if (new Date(dateFrom) > new Date(dateTo)) {
    return 'تاريخ البداية يجب أن يسبق تاريخ النهاية.';
  }
  return null;
}
