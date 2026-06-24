import type { NodeType } from "../types/graph.js";

export const NODE_TYPE_HEX_COLORS: Record<NodeType, string> = {
  root: "#ec4899",
  pillar: "#3b82f6",
  objective: "#10b981",
  initiative: "#8b5cf6",
};

export const NODE_TYPE_BG_CLASSES: Record<NodeType, string> = {
  root: "bg-pink-500",
  pillar: "bg-blue-500",
  objective: "bg-green-500",
  initiative: "bg-purple-500",
};

export const NODE_TYPE_LABELS: Record<NodeType, string> = {
  root: "Root",
  pillar: "Pillar",
  objective: "Objective",
  initiative: "Initiative",
};

export function getNodeHexColor(type: NodeType): string {
  return NODE_TYPE_HEX_COLORS[type];
}
