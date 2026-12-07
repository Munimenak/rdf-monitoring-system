interface StatusCardProps {
  title: string;
  value: string;
  status?: "normal" | "warning" | "error" | "offline";
}

export default function StatusCard({ title, value, status = "normal" }: StatusCardProps) {
  const statusColor = {
    normal: "border-l-4 border-green-500",
    warning: "border-l-4 border-yellow-500",
    error: "border-l-4 border-red-500",
    offline: "border-l-4 border-gray-400",
  };

  return (
    <div className={`bg-white p-4 rounded-lg shadow ${statusColor[status]}`}>
      <p className="text-sm text-gray-500 mb-1">{title}</p>
      <p className="text-xl font-bold text-gray-800">{value}</p>
    </div>
  );
}
