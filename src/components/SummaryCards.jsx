import { getSummary, formatCurrency } from '../utils/aggregations';

export function SummaryCards({ transactions }) {
  const { income, expense, balance, count } = getSummary(transactions);

  return (
    <div className="grid grid-4">
      <div className="card">
        <h3>Total Pemasukan</h3>
        <div className="income">{formatCurrency(income)}</div>
      </div>
      <div className="card">
        <h3>Total Pengeluaran</h3>
        <div className="expense">{formatCurrency(expense)}</div>
      </div>
      <div className="card">
        <h3>Saldo</h3>
        <div className={balance >= 0 ? 'income' : 'expense'}>
          {formatCurrency(balance)}
        </div>
      </div>
      <div className="card">
        <h3>Jumlah Transaksi</h3>
        <div>{count}</div>
      </div>
    </div>
  );
}
