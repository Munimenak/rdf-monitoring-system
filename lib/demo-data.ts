// Data simulasi untuk tampilan frontend. Tidak terhubung ke ESP32.
export const demoSystemStatus = {
  systemStatus: "RUNNING",
  esp32Status: "ONLINE",
  internetStatus: "TERHUBUNG",
  powerStatus: "PLN",
  motorStatus: "ON",
  pumpStatus: "OFF",
  dirtyWaterLevel: 72,
  cleanWaterLevel: 45,
  backwashCountToday: 3,
  lastDataReceived: new Date().toLocaleString("id-ID"),
};

export const demoWaterLevelData = [
  { time: "08:00", dirty: 65, clean: 40 },
  { time: "09:00", dirty: 68, clean: 42 },
  { time: "10:00", dirty: 72, clean: 45 },
  { time: "11:00", dirty: 75, clean: 48 },
  { time: "12:00", dirty: 70, clean: 44 },
  { time: "13:00", dirty: 72, clean: 45 },
];

export const demoMotorCurrentData = [
  { time: "08:00", current: 1.2 },
  { time: "09:00", current: 1.3 },
  { time: "10:00", current: 1.1 },
  { time: "11:00", current: 1.4 },
  { time: "12:00", current: 1.2 },
  { time: "13:00", current: 1.3 },
];

export const demoPumpCurrentData = [
  { time: "08:00", current: 0 },
  { time: "09:00", current: 0 },
  { time: "10:00", current: 0.8 },
  { time: "11:00", current: 0 },
  { time: "12:00", current: 0 },
  { time: "13:00", current: 0 },
];

export const demoBackwashHistory = [
  { time: "08:00", active: 0 },
  { time: "09:00", active: 0 },
  { time: "10:00", active: 1 },
  { time: "11:00", active: 0 },
  { time: "12:00", active: 0 },
  { time: "13:00", active: 1 },
];

export const demoLoggerData = [
  { id: 1, timestamp: "2025-01-15 10:00:00", dirtyLevel: 72, cleanLevel: 45, motor: "ON", pump: "OFF", backwash: "NO", motorCurrent: 1.2, pumpCurrent: 0, system: "RUNNING" },
  { id: 2, timestamp: "2025-01-15 09:00:00", dirtyLevel: 68, cleanLevel: 42, motor: "ON", pump: "OFF", backwash: "NO", motorCurrent: 1.3, pumpCurrent: 0, system: "RUNNING" },
  { id: 3, timestamp: "2025-01-15 08:00:00", dirtyLevel: 65, cleanLevel: 40, motor: "ON", pump: "OFF", backwash: "NO", motorCurrent: 1.2, pumpCurrent: 0, system: "RUNNING" },
];

export const demoAlarms = [
  { id: 1, time: "2025-01-15 10:30:00", type: "Level air kotor tinggi", priority: "HIGH", description: "Level melebihi 80%", status: "ACTIVE" },
  { id: 2, time: "2025-01-15 09:15:00", type: "Arus motor berlebihan", priority: "MEDIUM", description: "Arus > 1.5A", status: "RESOLVED" },
];
