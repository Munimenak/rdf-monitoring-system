"use client";

import { useState, useEffect, useMemo } from "react";

export default function DataLoggerPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/telemetry");
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filtered = useMemo(() => {
    return data.filter((row) =>
      Object.values(row).some((val) =>
        String(val).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, data]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const exportCSV = () => {
    const headers = ["Tanggal/Waktu", "Level Kotor", "Level Bersih", "Motor", "Pompa", "Backwash", "Arus Motor", "Arus Pompa", "Sistem"];
    const rows = filtered.map((r) => [r.created_at, r.dirty_level, r.clean_level, r.motor_status, r.pump_status, r.backwash_status, r.motor_current, r.pump_current, r.system_status]);
    const csvContent = [headers, ...rows].map((e) => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "rdf_data_logger.csv";
    link.click();
  };

  if (loading) return <div className="p-8 text-center text-gray-600">Memuat data...</div>;

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Data Logger</h1>
        <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded">LIVE</span>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <input
          type="text"
          placeholder="Cari data..."
          className="border p-2 rounded flex-1"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
        <button onClick={exportCSV} className="bg-industrial-blue text-white px-4 py-2 rounded">
          Export CSV
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-3 text-left">Waktu</th>
              <th className="p-3 text-left">Kotor</th>
              <th className="p-3 text-left">Bersih</th>
              <th className="p-3 text-left">Motor</th>
              <th className="p-3 text-left">Pompa</th>
              <th className="p-3 text-left">Backwash</th>
              <th className="p-3 text-left">Arus Motor</th>
              <th className="p-3 text-left">Arus Pompa</th>
              <th className="p-3 text-left">Sistem</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((row, index) => (
              <tr key={row.id || index} className="border-t">
                <td className="p-3">{new Date(row.created_at).toLocaleString("id-ID")}</td>
                <td className="p-3">{row.dirty_level}%</td>
                <td className="p-3">{row.clean_level}%</td>
                <td className="p-3">{row.motor_status}</td>
                <td className="p-3">{row.pump_status}</td>
                <td className="p-3">{row.backwash_status}</td>
                <td className="p-3">{row.motor_current}A</td>
                <td className="p-3">{row.pump_current}A</td>
                <td className="p-3">{row.system_status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Sebelumnya
        </button>
        <span>Halaman {page} dari {totalPages || 1}</span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page >= totalPages}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Berikutnya
        </button>
      </div>
    </div>
  );
}
