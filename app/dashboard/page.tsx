"use client";

import { useState, useEffect } from "react";
import StatusCard from "@/components/StatusCard";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Mengambil data asli dari API yang terhubung ke Supabase
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/telemetry");
        const result = await response.json();
        
        if (result && result.length > 0) {
          const latest = result[0];
          setData({
            systemStatus: latest.system_status || "UNKNOWN",
            esp32Status: "ONLINE",
            internetStatus: "TERHUBUNG",
            powerStatus: "PLN",
            motorStatus: latest.motor_status || "OFF",
            pumpStatus: latest.pump_status || "OFF",
            dirtyWaterLevel: latest.dirty_level || 0,
            cleanWaterLevel: latest.clean_level || 0,
            backwashCountToday: 0, // Nanti bisa dikembangkan
            lastDataReceived: new Date(latest.created_at).toLocaleString("id-ID"),
            chartData: result.slice(0, 10).reverse().map((item: any) => ({
              time: new Date(item.created_at).toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' }),
              dirty: item.dirty_level,
              clean: item.clean_level,
              motorCurrent: item.motor_current,
              pumpCurrent: item.pump_current,
            }))
          });
        }
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
    const interval = setInterval(fetchData, 5000); // Refresh tiap 5 detik
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className="p-8 text-center text-gray-600">Memuat data dari Supabase...</div>;
  if (!data) return <div className="p-8 text-center text-red-500">Belum ada data dari ESP32. Pastikan data uji coba sudah dimasukkan.</div>;

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded">LIVE</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatusCard title="Status Sistem" value={data.systemStatus} status={data.systemStatus === "RUNNING" ? "normal" : "error"} />
        <StatusCard title="ESP32" value={data.esp32Status} status="normal" />
        <StatusCard title="Internet" value={data.internetStatus} status="normal" />
        <StatusCard title="Sumber Listrik" value={data.powerStatus} status="normal" />
        <StatusCard title="Motor Drum" value={data.motorStatus} status={data.motorStatus === "ON" ? "normal" : "offline"} />
        <StatusCard title="Pompa Backwash" value={data.pumpStatus} status={data.pumpStatus === "ON" ? "normal" : "offline"} />
        <StatusCard title="Level Air Kotor" value={`${data.dirtyWaterLevel}%`} status={data.dirtyWaterLevel > 80 ? "warning" : "normal"} />
        <StatusCard title="Level Air Bersih" value={`${data.cleanWaterLevel}%`} status={data.cleanWaterLevel < 30 ? "warning" : "normal"} />
        <StatusCard title="Backwash Hari Ini" value={`${data.backwashCountToday}x`} status="normal" />
        <StatusCard title="Data Terakhir" value={data.lastDataReceived} status="normal" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-semibold mb-4 text-gray-700">Level Air (%)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data.chartData}>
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
            <LineChart data={data.chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis domain={[0, 2]} />
              <Tooltip />
              <Line type="monotone" dataKey="motorCurrent" stroke="#10b981" name="Motor" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
