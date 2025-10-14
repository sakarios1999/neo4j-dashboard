export type NodeType = "root" | "pillar" | "objective" | "initiative";

export interface GraphNode {
  id: string;
  type: NodeType;
  label: string;
  description: string;
  details?: string;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  label: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface AIResponse {
  keywords: string[];
  response: string;
}
