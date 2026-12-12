import { useEffect, useMemo, useState } from 'react';
import { Download, Plus } from 'lucide-react';
import { ErrorState, LoadingState } from '@/components/common/StateViews';
import { DuesTab } from '@/components/finance/DuesTab';
import { KpiGrid } from '@/components/finance/KpiGrid';
import { PaymentStatusDonut } from '@/components/finance/PaymentStatusDonut';
import { RecordPaymentModal } from '@/components/finance/RecordPaymentModal';
import { ReportsTab } from '@/components/finance/ReportsTab';
import { RevenueChart } from '@/components/finance/RevenueChart';
import { StudentPaymentsTab } from '@/components/finance/StudentPaymentsTab';
import { StudentProfileDrawer } from '@/components/finance/StudentProfileDrawer';
import { SubscriptionsTab } from '@/components/finance/SubscriptionsTab';
import { TransactionsTab } from '@/components/finance/TransactionsTab';
import { useFinance } from '@/context/FinanceContext';
import { useToast } from '@/context/ToastContext';
import { exportService } from '@/services/exportService';
import type { FinanceMonthKey, PaymentStatus } from '@/types/finance';

const FINANCE_TABS = [
  'مدفوعات الطلاب',
  'الاشتراكات',
  'المستحقات',
  'سجل المعاملات',
  'التقارير',
] as const;

const MONTH_OPTIONS: FinanceMonthKey[] = ['أكتوبر ٢٠٢٦', 'سبتمبر ٢٠٢٦', 'أغسطس ٢٠٢٦'];

export function FinancePage() {
  const {
    month,
    setMonth,
    students,
    transactions,
    monthlySeries,
    summary,
    globalSearch,
    setGlobalSearch,
    loading,
    error,
    refreshFinanceData,
    openProfileDrawer,
    openPaymentModal,
    sendReminder,
  } = useFinance();

  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<number>(0);
  const [groupFilter, setGroupFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | ''>('');

  useEffect(() => {
    if (globalSearch.trim() && activeTab !== 0 && activeTab !== 3) {
      setActiveTab(0);
    }
  }, [globalSearch, activeTab]);

  const allGroups = useMemo(
    () => Array.from(new Set(students.map((student) => student.group))),
    [students],
  );

  const filteredStudents = useMemo(() => {
    const query = globalSearch.trim().toLowerCase();
    return students.filter((student) => {
      const matchesQuery =
        !query ||
        student.name.toLowerCase().includes(query) ||
        student.plan.toLowerCase().includes(query);
      const matchesGroup = !groupFilter || student.group === groupFilter;
      const matchesStatus = !statusFilter || student.paymentStatus === statusFilter;
      return matchesQuery && matchesGroup && matchesStatus;
    });
  }, [students, globalSearch, groupFilter, statusFilter]);

  const handleToggleDonutStatus = (status: PaymentStatus) => {
    setStatusFilter((prev) => (prev === status ? '' : status));
    if (activeTab !== 0 && activeTab !== 1) {
      setActiveTab(0);
    }
  };

  const handleExportExcel = () => {
    exportService.exportStudentsExcelCsv(filteredStudents, `debugz-finance-${month}`);
    showToast('جارٍ تجهيز ملف Excel…');
  };

  const handleExportPdf = () => {
    showToast('جارٍ تجهيز ملف PDF…');
    exportService.triggerPrintPdf();
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ flex: 1, minWidth: 220 }}>
          <h2>الإدارة المالية</h2>
          <p>تابع إيراداتك واشتراكات طلابك والمبالغ المستحقة في مكان واحد.</p>
        </div>

        <select
          className="dz-select"
          value={month}
          onChange={(e) => setMonth(e.target.value as FinanceMonthKey)}
          aria-label="اختيار الشهر"
        >
          {MONTH_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <button type="button" className="dz-btn" onClick={handleExportExcel}>
          <Download size={16} strokeWidth={1.7} />
          تصدير Excel
        </button>

        <button type="button" className="dz-btn" onClick={handleExportPdf}>
          <Download size={16} strokeWidth={1.7} />
          تصدير PDF
        </button>

        <button type="button" className="dz-btn pri" onClick={() => openPaymentModal(null)}>
          <Plus size={16} strokeWidth={1.9} />
          تسجيل دفعة
        </button>
      </div>

      {loading ? (
        <LoadingState label="جارٍ تحميل البيانات المالية..." />
      ) : error ? (
        <ErrorState message={error} onRetry={refreshFinanceData} />
      ) : (
        <>
          <KpiGrid students={students} summary={summary} />

          <section className="charts-grid" aria-label="الرسوم البيانية المالية">
            <RevenueChart series={monthlySeries} />
            <PaymentStatusDonut
              students={students}
              activeStatusFilter={statusFilter}
              onSelectStatus={handleToggleDonutStatus}
            />
          </section>

          <div className="dz-tabs" role="tablist" aria-label="أقسام الإدارة المالية">
            {FINANCE_TABS.map((label, idx) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={activeTab === idx}
                className={`dz-tab ${activeTab === idx ? 'on' : ''}`}
                onClick={() => setActiveTab(idx)}
              >
                {label}
              </button>
            ))}
          </div>

          {activeTab === 0 && (
            <StudentPaymentsTab
              students={filteredStudents}
              allGroups={allGroups}
              searchQuery={globalSearch}
              onSearchChange={setGlobalSearch}
              groupFilter={groupFilter}
              onGroupChange={setGroupFilter}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              onViewProfile={openProfileDrawer}
            />
          )}

          {activeTab === 1 && (
            <SubscriptionsTab
              students={filteredStudents}
              allGroups={allGroups}
              searchQuery={globalSearch}
              onSearchChange={setGlobalSearch}
              groupFilter={groupFilter}
              onGroupChange={setGroupFilter}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              onViewProfile={openProfileDrawer}
            />
          )}

          {activeTab === 2 && (
            <DuesTab
              students={students}
              onSendReminder={sendReminder}
              onRecordPayment={(studentId) => openPaymentModal(studentId)}
            />
          )}

          {activeTab === 3 && (
            <TransactionsTab transactions={transactions} searchQuery={globalSearch} />
          )}

          {activeTab === 4 && <ReportsTab students={students} transactions={transactions} />}
        </>
      )}

      <StudentProfileDrawer />
      <RecordPaymentModal />
    </div>
  );
}
