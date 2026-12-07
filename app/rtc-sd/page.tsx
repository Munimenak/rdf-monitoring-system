"use client";

import DemoBadge from "@/components/DemoBadge";
import StatusCard from "@/components/StatusCard";

export default function RtcSdPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">RTC & MicroSD</h1>
        <DemoBadge />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <StatusCard title="Waktu RTC DS3231" value={new Date().toLocaleString("id-ID")} status="normal" />
        <StatusCard title="Status RTC" value="OK" status="normal" />
        <StatusCard title="Status MicroSD" value="TERPASANG" status="normal" />
        <StatusCard title="Penyimpanan Terakhir" value="2025-01-15 10:30:00" status="normal" />
        <StatusCard title="Data Belum Tersinkron" value="0 record" status="normal" />
        <StatusCard title="Sinkronisasi Database" value="TERSINKRON" status="normal" />
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-200 p-4 rounded-lg">
        <h2 className="font-semibold text-blue-800 mb-2">Cara Kerja Penyimpanan Lokal</h2>
        <p className="text-sm text-blue-700">
          Ketika koneksi internet terputus, data sensor disimpan sementara ke MicroSD.
          Setelah internet tersedia kembali, sistem akan menyinkronkan data yang belum terkirim ke database Supabase secara otomatis.
        </p>
      </div>
    </div>
  );
}
