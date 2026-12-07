"use client";

import { useState, useMemo } from "react";
import DemoBadge from "@/components/DemoBadge";
import { demoLoggerData } from "@/lib/demo-data";

export default function DataLoggerPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filtered = useMemo(() => {
    return demoLoggerData.filter((row) =>
      Object.values(row).some((val) =>
        String(val).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const exportCSV = () => {
    const headers = ["Tanggal/Waktu", "Level Kotor", "Level Bersih", "Motor", "Pompa", "Backwash", "Arus Motor", "Arus Pompa", "Sistem"];
    const rows = filtered.map((r) => [r.timestamp, r.dirtyLevel, r.cleanLevel, r.motor, r.pump, r.backwash, r.motorCurrent, r.pumpCurrent, r.system]);
    const csvContent = [headers, ...rows].map((e) => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "rdf_data_logger.csv";
    link.click();
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Data Logger</h1>
        <DemoBadge />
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
            {paginated.map((row) => (
              <tr key={row.id} className="border-t">
                <td className="p-3">{row.timestamp}</td>
                <td className="p-3">{row.dirtyLevel}%</td>
                <td className="p-3">{row.cleanLevel}%</td>
                <td className="p-3">{row.motor}</td>
                <td className="p-3">{row.pump}</td>
                <td className="p-3">{row.backwash}</td>
                <td className="p-3">{row.motorCurrent}A</td>
                <td className="p-3">{row.pumpCurrent}A</td>
                <td className="p-3">{row.system}</td>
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
