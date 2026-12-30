import { useState, useMemo } from 'react';
import { useTransactions } from './hooks/useTransactions';
import { SummaryCards } from './components/SummaryCards';
import { TransactionForm } from './components/TransactionForm';
import { ExcelUploader } from './components/ExcelUploader';
import { TransactionTable } from './components/TransactionTable';
import { Filters } from './components/Filters';
import {
  MonthlyChart,
  CategoryChart,
  WeeklyChart,
  DailyChart,
} from './components/Charts';
import { exportToJSON } from './utils/storage';

function applyFilters(transactions, filters) {
  return transactions.filter((t) => {
    if (filters.type !== 'all' && t.type !== filters.type) return false;
    if (filters.startDate && t.date < filters.startDate) return false;
    if (filters.endDate && t.date > filters.endDate) return false;
    return true;
  });
}

function App() {
  const { transactions, addTransaction, addTransactions, removeTransaction } =
    useTransactions();
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    type: 'all',
  });

  const filtered = useMemo(
    () => applyFilters(transactions, filters),
    [transactions, filters]
  );

  return (
    <div>
      <header className="header">
        <h1>Dashboard Keuangan</h1>
        <div className="actions">
          <button className="secondary" onClick={() => exportToJSON(transactions)}>
            Export JSON
          </button>
        </div>
      </header>

      <SummaryCards transactions={filtered} />

      <div className="grid grid-2" style={{ marginTop: 24 }}>
        <TransactionForm onAdd={addTransaction} />
        <ExcelUploader onUpload={addTransactions} />
      </div>

      <div style={{ marginTop: 24 }}>
        <Filters filters={filters} onChange={setFilters} />
      </div>

      <div className="grid grid-2" style={{ marginTop: 24 }}>
        <MonthlyChart transactions={filtered} />
        <CategoryChart transactions={filtered} />
      </div>

      <div className="grid grid-2" style={{ marginTop: 24 }}>
        <WeeklyChart transactions={filtered} />
        <DailyChart transactions={filtered} />
      </div>

      <div style={{ marginTop: 24 }}>
        <TransactionTable
          transactions={filtered}
          onDelete={removeTransaction}
        />
      </div>
    </div>
  );
}

export default App;
