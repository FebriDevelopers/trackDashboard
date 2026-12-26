import { useState } from 'react';

function getTodayString() {
  return new Date().toISOString().slice(0, 10);
}

export function TransactionForm({ onAdd }) {
  const [form, setForm] = useState({
    date: getTodayString(),
    type: 'expense',
    amount: '',
    description: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = Number(form.amount);
    if (!form.date || Number.isNaN(amount) || amount <= 0) return;

    onAdd({
      id: crypto.randomUUID(),
      date: form.date,
      type: form.type,
      amount,
      description: form.description.trim() || '-',
      createdAt: new Date().toISOString(),
    });

    setForm((prev) => ({ ...prev, amount: '', description: '' }));
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Tambah Transaksi Manual</h2>
      <div className="grid grid-2" style={{ alignItems: 'end' }}>
        <div className="form-group">
          <label htmlFor="date">Tanggal</label>
          <input
            id="date"
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="type">Tipe</label>
          <select
            id="type"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="expense">Pengeluaran</option>
            <option value="income">Pemasukan</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="amount">Jumlah (Rp)</label>
          <input
            id="amount"
            type="number"
            min="1"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            placeholder="Contoh: 50000"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Deskripsi / Kategori</label>
          <input
            id="description"
            type="text"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Contoh: Makan siang"
          />
        </div>
        <button type="submit" style={{ background: 'var(--accent)', color: '#fff' }}>
          Tambah
        </button>
      </div>
    </form>
  );
}
