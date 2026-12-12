import { useState } from 'react';
import { ChevronDown, ChevronUp, Send } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

const FAQS = [
  {
    q: 'كيف أسجّل دفعة جزئية لطالب؟',
    a: 'من صفحة المالية والمدفوعات، اضغط على زر "تسجيل دفعة"، ثم اختر الطالب وأدخل المبلغ المدفوع وطريقة الدفع، وسيتم تحديث المتبقي وحالة الطالب تلقائيًا.',
  },
  {
    q: 'كيف أصدر تقارير Excel أو PDF؟',
    a: 'يمكنك استخدام أزرار التصدير في أعلى صفحة المالية أو الانتقال إلى تبويب "التقارير" لتحديد نطاق زمني مخصص وتصدير الملف المطلوب.',
  },
  {
    q: 'كيف أرسل تذكيرًا للطلاب المتأخرين عن السداد؟',
    a: 'من تبويب "المستحقات"، يظهر أمام كل طالب زر "إرسال تذكير" لإرسال إشعار فوري بالمبلغ المتبقي وتاريخ الاستحقاق.',
  },
];

export function HelpCenterPage() {
  const { showToast } = useToast();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !details.trim()) {
      setError('يرجى كتابة عنوان المشكلة والتفاصيل.');
      return;
    }
    setError('');
    setSubject('');
    setDetails('');
    showToast('تم إرسال طلب الدعم الفني بنجاح');
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <h2>مركز المساعدة والدعم</h2>
          <p>الأسئلة الشائعة والتواصل المباشر مع فريق الدعم الفني.</p>
        </div>
      </div>

      <div className="charts-grid" style={{ gridTemplateColumns: '1.2fr 1fr' }}>
        <div className="dz-card">
          <div className="card-head">
            <div>
              <h3>الأسئلة الشائعة</h3>
              <p>إجابات سريعة حول إدارة المدفوعات والاشتراكات</p>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  style={{
                    border: '1px solid var(--line)',
                    borderRadius: 12,
                    background: 'var(--soft)',
                    overflow: 'hidden',
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      background: 'none',
                      border: 0,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontWeight: 700,
                      textAlign: 'start',
                    }}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 14px 14px', color: 'var(--mut)', fontSize: 13 }}>
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <form className="dz-card" onSubmit={handleSubmit} noValidate>
          <div className="card-head">
            <div>
              <h3>إرسال تذكرة دعم</h3>
              <p>سيتواصل معك فريق الدعم خلال ٢٤ ساعة</p>
            </div>
          </div>

          <label className="field-label">
            <span>عنوان الطلب</span>
            <input
              className="field-control"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="مثال: استفسار عن ربط بوابة الدفع"
            />
          </label>

          <label className="field-label">
            <span>التفاصيل</span>
            <textarea
              className="field-control"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="اشرح المشكلة أو الاستفسار..."
            />
          </label>

          {error && (
            <p style={{ color: 'var(--overdue)', fontSize: 12, fontWeight: 700 }}>{error}</p>
          )}

          <button type="submit" className="dz-btn pri">
            <Send size={15} />
            إرسال الطلب
          </button>
        </form>
      </div>
    </div>
  );
}
