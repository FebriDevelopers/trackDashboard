export function Filters({ filters, onChange }) {
  return (
    <div className="card">
      <h2>Filter</h2>
      <div className="grid grid-4" style={{ alignItems: 'end' }}>
        <div className="form-group">
          <label htmlFor="startDate">Dari Tanggal</label>
          <input
            id="startDate"
            type="date"
            value={filters.startDate}
            onChange={(e) => onChange({ ...filters, startDate: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label htmlFor="endDate">Sampai Tanggal</label>
          <input
            id="endDate"
            type="date"
            value={filters.endDate}
            onChange={(e) => onChange({ ...filters, endDate: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label htmlFor="type">Tipe</label>
          <select
            id="type"
            value={filters.type}
            onChange={(e) => onChange({ ...filters, type: e.target.value })}
          >
            <option value="all">Semua</option>
            <option value="income">Pemasukan</option>
            <option value="expense">Pengeluaran</option>
          </select>
        </div>
        <button
          onClick={() =>
            onChange({ startDate: '', endDate: '', type: 'all' })
          }
        >
          Reset Filter
        </button>
      </div>
    </div>
  );
}
