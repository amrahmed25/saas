import { ReportsTab } from '@/components/finance/ReportsTab';
import { useFinance } from '@/context/FinanceContext';

export function ReportsPage() {
  const { students, transactions } = useFinance();

  return (
    <div>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <h2>التقارير والتحليلات</h2>
          <p>تصدير تقارير الإيرادات والمدفوعات والمستحقات بصيغتي Excel و PDF.</p>
        </div>
      </div>

      <ReportsTab students={students} transactions={transactions} />
    </div>
  );
}
