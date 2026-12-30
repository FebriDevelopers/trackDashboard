import { useState, useRef } from 'react';
import { parseExcelFile, parseJSONFile, normalizeTransactions } from '../utils/excel';

export function ExcelUploader({ onUpload }) {
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    try {
      const isJson = file.name.toLowerCase().endsWith('.json');
      const rows = isJson ? await parseJSONFile(file) : await parseExcelFile(file);
      const normalized = normalizeTransactions(rows);
      onUpload(normalized);
    } catch (err) {
      alert('Gagal membaca file: ' + err.message);
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="card">
      <h2>Upload Data Excel / JSON</h2>
      <p style={{ fontSize: 14, marginBottom: 12 }}>
        Format yang didukung: .xlsx, .xls, .json. Kolom Excel: Tanggal/Date/Tgl, Tipe/Type/Jenis, Jumlah/Amount/Nominal, Deskripsi/Description/Keterangan.
      </p>
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls,.json"
        onChange={handleFile}
        disabled={loading}
      />
      {loading && <p style={{ marginTop: 8 }}>Membaca file...</p>}
    </div>
  );
}
