"use client";

import StatusCard from "@/components/StatusCard";
import DemoBadge from "@/components/DemoBadge";
import { demoSystemStatus } from "@/lib/demo-data";

export default function MonitoringPage() {
  const data = demoSystemStatus;

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Monitoring RDF</h1>
        <DemoBadge />
      </div>

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="font-semibold text-gray-700 mb-4">Diagram Alur Sistem RDF</h2>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-slate-50 rounded">
          <div className="text-center p-3 bg-red-100 rounded">Air Kotor Masuk</div>
          <div className="text-2xl">→</div>
          <div className="text-center p-3 bg-blue-100 rounded">Drum & Mesh</div>
          <div className="text-2xl">→</div>
          <div className="text-center p-3 bg-green-100 rounded">Air Bersih Keluar</div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-4 p-4 bg-slate-50 rounded">
          <div className="text-center p-3 bg-yellow-100 rounded">Kotoran Tertahan</div>
          <div className="text-2xl">←</div>
          <div className="text-center p-3 bg-purple-100 rounded">Nozzle Backwash</div>
          <div className="text-2xl">→</div>
          <div className="text-center p-3 bg-gray-200 rounded">Kotoran Dibuang</div>
        </div>
        <p className="text-sm text-gray-500 mt-4">
          Air kotor masuk ke dalam drum, melewati mesh, kotoran tertahan, air bersih keluar. Nozzle menyemprotkan air untuk backwash, kotoran terlepas dan dibuang.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatusCard title="Motor Drum" value={data.motorStatus} status="normal" />
        <StatusCard title="Pompa Backwash" value={data.pumpStatus} status="offline" />
        <StatusCard title="Level Air Kotor" value={`${data.dirtyWaterLevel}%`} status="warning" />
        <StatusCard title="Level Air Bersih" value={`${data.cleanWaterLevel}%`} status="normal" />
        <StatusCard title="Sensor Putaran" value="NORMAL" status="normal" />
        <StatusCard title="Tekanan Backwash" value="N/A" status="offline" />
      </div>
    </div>
  );
}
