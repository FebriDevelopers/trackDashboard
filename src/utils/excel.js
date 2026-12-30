import * as XLSX from 'xlsx';

export function parseExcelFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const json = XLSX.utils.sheet_to_json(firstSheet);
        resolve(json);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

export function parseJSONFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target.result;
        const parsed = JSON.parse(text);
        resolve(Array.isArray(parsed) ? parsed : []);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
}

export function normalizeTransactions(rows) {
  return rows
    .map((row) => {
      const keys = Object.keys(row);
      const find = (candidates) => {
        const key = keys.find((k) =>
          candidates.some((c) => k.toLowerCase().includes(c))
        );
        return key ? row[key] : undefined;
      };

      const dateRaw = find(['tanggal', 'date', 'tgl', 'waktu']);
      const typeRaw = find(['tipe', 'type', 'jenis', 'kategori']);
      const amountRaw = find(['jumlah', 'amount', 'nominal', 'total', 'harga']);
      const descriptionRaw = find(['deskripsi', 'description', 'keterangan', 'nama', 'item']);

      if (!dateRaw || amountRaw === undefined) return null;

      const date = normalizeDate(dateRaw);
      if (!date) return null;

      const amount = Number(amountRaw);
      if (Number.isNaN(amount) || amount <= 0) return null;

      const type = normalizeType(typeRaw);

      return {
        id: crypto.randomUUID(),
        date,
        type,
        amount,
        description: String(descriptionRaw || '').trim() || '-',
        createdAt: new Date().toISOString(),
      };
    })
    .filter(Boolean);
}

function normalizeDate(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === 'number') {
    const d = XLSX.SSF.parse_date_code(value);
    if (d) return `${d.y}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}`;
  }
  const str = String(value).trim();
  const parsed = new Date(str);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString().slice(0, 10);
}

function normalizeType(value) {
  if (!value) return 'expense';
  const str = String(value).toLowerCase();
  if (str.includes('pemasukan') || str.includes('income') || str.includes('masuk') || str.includes('revenue')) {
    return 'income';
  }
  return 'expense';
}
