"use client";

import DemoBadge from "@/components/DemoBadge";
import { demoAlarms } from "@/lib/demo-data";

export default function AlarmPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Alarm & Notifikasi</h1>
        <DemoBadge />
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-3 text-left">Waktu</th>
              <th className="p-3 text-left">Jenis Gangguan</th>
              <th className="p-3 text-left">Prioritas</th>
              <th className="p-3 text-left">Deskripsi</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {demoAlarms.map((alarm) => (
              <tr key={alarm.id} className="border-t">
                <td className="p-3">{alarm.time}</td>
                <td className="p-3">{alarm.type}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    alarm.priority === "HIGH" ? "bg-red-100 text-red-800" :
                    alarm.priority === "MEDIUM" ? "bg-yellow-100 text-yellow-800" :
                    "bg-gray-100 text-gray-800"
                  }`}>
                    {alarm.priority}
                  </span>
                </td>
                <td className="p-3">{alarm.description}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    alarm.status === "ACTIVE" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"
                  }`}>
                    {alarm.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 bg-white p-4 rounded-lg shadow">
        <h2 className="font-semibold mb-3">Daftar Alarm yang Didukung</h2>
        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
          <li>Level air kotor tinggi</li>
          <li>Level air bersih rendah</li>
          <li>Motor gagal berputar</li>
          <li>Arus motor berlebihan</li>
          <li>Arus pompa tidak normal</li>
          <li>Tekanan backwash tidak normal</li>
          <li>ESP32 offline</li>
          <li>Listrik mati</li>
          <li>Sistem kembali menyala</li>
        </ul>
      </div>
    </div>
  );
}
