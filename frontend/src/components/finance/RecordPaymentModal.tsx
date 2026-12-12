import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useFinance } from '@/context/FinanceContext';
import type { PaymentMethod } from '@/types/finance';
import { formatArabicNumber, PAYMENT_METHODS } from '@/utils/formatters';
import { validatePaymentForm } from '@/utils/validators';

export function RecordPaymentModal() {
  const {
    isPaymentModalOpen,
    paymentModalStudentId,
    closePaymentModal,
    students,
    recordPayment,
    submittingPayment,
  } = useFinance();

  const [studentId, setStudentId] = useState<number>(0);
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<PaymentMethod>(PAYMENT_METHODS[0]);
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isPaymentModalOpen) return;
    if (paymentModalStudentId !== null) {
      setStudentId(paymentModalStudentId);
    } else if (students.length > 0) {
      const firstUnpaid = students.find((s) => s.dueAmount - s.paidAmount > 0);
      setStudentId(firstUnpaid ? firstUnpaid.id : students[0].id);
    }
    setAmount('');
    setNote('');
    setErrorMsg(null);
  }, [isPaymentModalOpen, paymentModalStudentId, students]);

  useEffect(() => {
    if (!isPaymentModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePaymentModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPaymentModalOpen, closePaymentModal]);

  if (!isPaymentModalOpen) return null;

  const selectedStudent = students.find((s) => s.id === studentId);
  const remaining = selectedStudent ? selectedStudent.dueAmount - selectedStudent.paidAmount : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validatePaymentForm({ studentId, amount, note }, remaining);
    if (!validation.valid) {
      setErrorMsg(
        validation.errors.form ||
          validation.errors.amount ||
          validation.errors.studentId ||
          'يرجى التحقق من البيانات المدخلة.',
      );
      return;
    }
    setErrorMsg(null);
    await recordPayment({
      studentId,
      amount: Number(amount),
      method,
      note: note.trim() || undefined,
    });
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="record-payment-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closePaymentModal();
      }}
    >
      <form className="modal-dialog" onSubmit={handleSubmit} noValidate>
        <h3 id="record-payment-title">
          <span>تسجيل دفعة</span>
          <button
            type="button"
            className="icon-btn"
            onClick={closePaymentModal}
            aria-label="إغلاق النافذة"
          >
            <X size={18} strokeWidth={1.7} />
          </button>
        </h3>

        <label className="field-label">
          <span>الطالب</span>
          <select
            className="field-control"
            value={studentId}
            onChange={(e) => {
              setStudentId(Number(e.target.value));
              setErrorMsg(null);
            }}
            required
          >
            {students.map((student) => {
              const rem = student.dueAmount - student.paidAmount;
              return (
                <option key={student.id} value={student.id}>
                  {student.name} — المتبقي {formatArabicNumber(rem)} ج.م
                </option>
              );
            })}
          </select>
        </label>

        <label className="field-label">
          <span>المبلغ (ج.م)</span>
          <input
            type="number"
            min={1}
            className="field-control"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setErrorMsg(null);
            }}
            placeholder="مثال: ٥٠٠"
            required
          />
        </label>

        <div className="field-label">
          <span>طريقة الدفع</span>
          <div className="pay-methods" role="group" aria-label="طريقة الدفع">
            {PAYMENT_METHODS.map((item) => (
              <button
                key={item}
                type="button"
                className={method === item ? 'on' : undefined}
                onClick={() => setMethod(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <label className="field-label">
          <span>ملاحظة (اختياري)</span>
          <textarea
            className="field-control"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="مثال: دفعة القسط الثاني"
          />
        </label>

        {errorMsg && (
          <p
            style={{
              margin: '0 0 12px',
              color: 'var(--overdue)',
              fontSize: 12,
              fontWeight: 700,
            }}
            role="alert"
          >
            {errorMsg}
          </p>
        )}

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="submit"
            className="dz-btn pri"
            style={{ flex: 1, justifyContent: 'center' }}
            disabled={submittingPayment}
          >
            {submittingPayment ? 'جارٍ الحفظ...' : 'حفظ الدفعة'}
          </button>
          <button type="button" className="dz-btn" onClick={closePaymentModal}>
            إلغاء
          </button>
        </div>
      </form>
    </div>
  );
}
