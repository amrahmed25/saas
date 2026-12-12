import { useEffect, useMemo, useState } from 'react';
import { HelpCircle, Search } from 'lucide-react';
import { LoadingState } from '@/components/common/StateViews';
import { StatusChip } from '@/components/common/StatusChip';
import { useToast } from '@/context/ToastContext';
import { portalService } from '@/services/portalService';
import type { QuestionBankItem } from '@/types/portal';

export function QuestionBankPage() {
  const { showToast } = useToast();
  const [questions, setQuestions] = useState<QuestionBankItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('');

  useEffect(() => {
    void portalService.getQuestionBank().then((res) => {
      setQuestions(res.data);
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return questions.filter(
      (item) =>
        (!q || item.question.toLowerCase().includes(q) || item.topic.toLowerCase().includes(q)) &&
        (!difficulty || item.difficulty === difficulty),
    );
  }, [questions, query, difficulty]);

  if (loading) return <LoadingState />;

  return (
    <div>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <h2>بنك الأسئلة</h2>
          <p>مكتبة الأسئلة المصنّفة حسب الموضوع ومستوى الصعوبة.</p>
        </div>
        <button type="button" className="dz-btn pri" onClick={() => showToast('تم فتح نموذج إضافة سؤال')}>
          <HelpCircle size={16} />
          إضافة سؤال
        </button>
      </div>

      <div className="toolbar">
        <label className="search-box" style={{ width: 280 }}>
          <Search size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث في نص السؤال أو الموضوع..."
          />
        </label>
        <select className="dz-select" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option value="">كل المستويات</option>
          <option value="سهل">سهل</option>
          <option value="متوسط">متوسط</option>
          <option value="صعب">صعب</option>
        </select>
      </div>

      <div style={{ display: 'grid', gap: 12 }}>
        {filtered.map((q) => (
          <div key={q.id} className="dz-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <div>
              <b style={{ display: 'block', marginBottom: 4 }}>{q.question}</b>
              <small style={{ color: 'var(--mut)' }}>
                {q.topic} · {q.type}
              </small>
            </div>
            <StatusChip
              tone={q.difficulty === 'سهل' ? 'paid' : q.difficulty === 'متوسط' ? 'partial' : 'overdue'}
              label={q.difficulty}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
