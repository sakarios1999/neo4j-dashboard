import { Network } from "lucide-react";
import type { NodeType } from "../types/graph.js";
import { NODE_TYPE_HEX_COLORS, NODE_TYPE_LABELS } from "../utils/nodeColors.js";

const legendItems = (Object.keys(NODE_TYPE_HEX_COLORS) as NodeType[]).map(
  (type) => ({ type: NODE_TYPE_LABELS[type], color: NODE_TYPE_HEX_COLORS[type] })
);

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
