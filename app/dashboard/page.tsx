"use client";

import { useState, useEffect } from "react";
import StatusCard from "@/components/StatusCard";
import DemoBadge from "@/components/DemoBadge";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar,
} from "recharts";
import {
  demoSystemStatus, demoWaterLevelData, demoMotorCurrentData, demoPumpCurrentData, demoBackwashHistory,
} from "@/lib/demo-data";

export default function DashboardPage() {
  const [data, setData] = useState(demoSystemStatus);

  useEffect(() => {
    setData(demoSystemStatus);
  }, []);

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <DemoBadge />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatusCard title="Status Sistem" value={data.systemStatus} status="normal" />
        <StatusCard title="ESP32" value={data.esp32Status} status="normal" />
        <StatusCard title="Internet" value={data.internetStatus} status="normal" />
        <StatusCard title="Sumber Listrik" value={data.powerStatus} status="normal" />
        <StatusCard title="Motor Drum" value={data.motorStatus} status="normal" />
        <StatusCard title="Pompa Backwash" value={data.pumpStatus} status="offline" />
        <StatusCard title="Level Air Kotor" value={`${data.dirtyWaterLevel}%`} status="warning" />
        <StatusCard title="Level Air Bersih" value={`${data.cleanWaterLevel}%`} status="normal" />
        <StatusCard title="Backwash Hari Ini" value={`${data.backwashCountToday}x`} status="normal" />
        <StatusCard title="Data Terakhir" value={data.lastDataReceived} status="normal" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-semibold mb-4 text-gray-700">Level Air (%)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={demoWaterLevelData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="dirty" stroke="#f59e0b" name="Kotor" />
              <Line type="monotone" dataKey="clean" stroke="#3b82f6" name="Bersih" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-semibold mb-4 text-gray-700">Arus Motor (A)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={demoMotorCurrentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis domain={[0, 2]} />
              <Tooltip />
              <Line type="monotone" dataKey="current" stroke="#10b981" name="Motor" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-semibold mb-4 text-gray-700">Arus Pompa (A)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={demoPumpCurrentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis domain={[0, 1.5]} />
              <Tooltip />
              <Line type="monotone" dataKey="current" stroke="#8b5cf6" name="Pompa" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-semibold mb-4 text-gray-700">Riwayat Backwash</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={demoBackwashHistory}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis domain={[0, 1]} ticks={[0, 1]} />
              <Tooltip />
              <Bar dataKey="active" fill="#ef4444" name="Backwash" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
