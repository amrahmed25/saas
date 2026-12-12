import { FinanceProvider } from '@/context/FinanceContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/context/ToastContext';
import { AppRouter } from '@/routes/AppRouter';

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <FinanceProvider>
          <AppRouter />
        </FinanceProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
