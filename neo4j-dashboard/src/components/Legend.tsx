import { Network } from "lucide-react";

const legendItems = [
  { type: "Root", color: "#ec4899" },
  { type: "Pillar", color: "#3b82f6" },
  { type: "Objective", color: "#10b981" },
  { type: "Initiative", color: "#8b5cf6" },
];

export default function Legend() {
  return (
    <div className="glass-panel p-4 space-y-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-purple-300">
        <Network size={16} />
        <span>Legend</span>
      </div>
      <div className="space-y-2">
        {legendItems.map((item) => (
          <div key={item.type} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-gray-300">{item.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
