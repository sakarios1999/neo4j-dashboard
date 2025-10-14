import { Handle, Position } from "reactflow";
import type { NodeType } from "../types/graph.js";

interface CustomNodeProps {
  data: {
    label: string;
    type: NodeType;
    selected?: boolean;
  };
}

const nodeColors = {
  root: "#ec4899",
  pillar: "#3b82f6",
  objective: "#10b981",
  initiative: "#8b5cf6",
};

export default function CustomNode({ data }: CustomNodeProps) {
  const color = nodeColors[data.type];

  return (
    <div
      className={`px-4 py-2 rounded-full border-2 text-white text-sm font-medium transition-all duration-300 ${
        data.selected
          ? "ring-2 ring-white ring-offset-2 ring-offset-transparent"
          : ""
      }`}
      style={{
        backgroundColor: color,
        borderColor: color,
        boxShadow: `0 0 20px ${color}40`,
        minWidth: "120px",
        textAlign: "center",
      }}
    >
      <Handle type="target" position={Position.Top} className="opacity-0" />
      {data.label}
      <Handle type="source" position={Position.Bottom} className="opacity-0" />
    </div>
  );
}
