import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="dz-card" style={{ textAlign: 'center', padding: '48px 20px' }}>
      <h2 style={{ margin: '0 0 8px' }}>الصفحة غير موجودة</h2>
      <p style={{ color: 'var(--mut)', margin: '0 0 18px' }}>
        تعذر العثور على المسار المطلوب في بوابة المعلّم.
      </p>
      <Link to="/finance" className="dz-btn pri" style={{ textDecoration: 'none' }}>
        العودة إلى المالية والمدفوعات
      </Link>
    </div>
  );
}
