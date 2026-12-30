import { formatCurrency } from '../utils/aggregations';

export function TransactionTable({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className="card">
        <h2>Daftar Transaksi</h2>
        <p>Belum ada transaksi.</p>
      </div>
    );
  }

  return (
    <div className="card table-card">
      <h2>Daftar Transaksi</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>Tipe</th>
              <th>Deskripsi</th>
              <th>Jumlah</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>
                  <span className={`badge ${t.type}`}>
                    {t.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                  </span>
                </td>
                <td>{t.description}</td>
                <td className={t.type}>
                  {t.type === 'income' ? '+' : '-'}{' '}
                  {formatCurrency(t.amount)}
                </td>
                <td>
                  <button
                    className="danger"
                    onClick={() => onDelete(t.id)}
                    title="Hapus"
                  >
                    ×
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
