"use client";

import DemoBadge from "@/components/DemoBadge";

export default function SettingsPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Pengaturan</h1>
        <DemoBadge />
      </div>

      <div className="bg-white p-6 rounded-lg shadow max-w-lg">
        <h2 className="font-semibold mb-4">Konfigurasi Ambang Batas (Demo)</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Level Air Kotor Maksimal (%)</label>
            <input type="number" defaultValue={80} className="border p-2 rounded w-full" disabled />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Level Air Bersih Minimal (%)</label>
            <input type="number" defaultValue={30} className="border p-2 rounded w-full" disabled />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Arus Motor Maksimal (A)</label>
            <input type="number" defaultValue={1.8} step="0.1" className="border p-2 rounded w-full" disabled />
          </div>
          <p className="text-xs text-gray-500">
            Pengaturan ini masih dalam mode DEMO. Pada tahap selanjutnya, nilai dapat disimpan ke database.
          </p>
        </div>
      </div>
    </div>
  );
}
