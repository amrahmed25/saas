import { AlertCircle, Loader2, RefreshCw } from 'lucide-react';

export function LoadingState({ label = 'جارٍ تحميل البيانات...' }: { label?: string }) {
  return (
    <div
      className="dz-card"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        padding: '48px 20px',
        color: 'var(--mut)',
      }}
      role="status"
    >
      <Loader2 size={20} className="animate-spin" style={{ color: 'var(--or)' }} />
      <span>{label}</span>
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      className="dz-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        padding: '40px 20px',
        textAlign: 'center',
      }}
      role="alert"
    >
      <AlertCircle size={28} style={{ color: 'var(--overdue)' }} />
      <div>
        <strong style={{ display: 'block', marginBottom: 4 }}>تعذر تحميل البيانات</strong>
        <span style={{ color: 'var(--mut)' }}>{message}</span>
      </div>
      {onRetry && (
        <button type="button" className="dz-btn" onClick={onRetry}>
          <RefreshCw size={16} />
          إعادة المحاولة
        </button>
      )}
    </div>
  );
}
