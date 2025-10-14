import { useState } from "react";
import { BarChart3, Key, Sparkles, X } from "lucide-react";
import NodeDetails from "./NodeDetails";
import AIChat from "./AIChat";
import type { GraphNode } from "../types/graph.js";
import type { GraphEdge } from "../types/graph.js";

interface RightSidebarProps {
  selectedNode: GraphNode | null;
  edges: GraphEdge[];
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export default function RightSidebar({
  selectedNode,
  edges,
  isCollapsed,
  onToggleCollapse,
}: RightSidebarProps) {
  const [activeTab, setActiveTab] = useState<"insights" | "details">("details");

  if (isCollapsed) {
    return (
      <div className="w-12 bg-black/20 backdrop-blur-xl border-l border-white/10 flex flex-col items-center py-4">
        <button
          onClick={onToggleCollapse}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
        >
          <X className="w-4 h-4 text-white rotate-180" />
        </button>
      </div>
    );
  }

  const strategicHubs = [
    { name: "Qatar NDS3 2024-2030", connections: 5, type: "root" },
    { name: "Economic Development", connections: 5, type: "pillar" },
    { name: "Innovation & R&D", connections: 5, type: "objective" },
    { name: "Human Development", connections: 4, type: "pillar" },
    { name: "Social Development", connections: 4, type: "pillar" },
  ];

  const typeColors = {
    root: "#ec4899",
    pillar: "#3b82f6",
    objective: "#10b981",
    initiative: "#8b5cf6",
  };

  return (
    <div className="w-96 bg-black/20 backdrop-blur-xl border-l border-white/10 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("insights")}
            className={`px-3 py-1 rounded text-sm transition-colors ${
              activeTab === "insights"
                ? "bg-purple-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Insights
          </button>
          <button
            onClick={() => setActiveTab("details")}
            className={`px-3 py-1 rounded text-sm transition-colors ${
              activeTab === "details"
                ? "bg-purple-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Details
          </button>
        </div>
        <button
          onClick={onToggleCollapse}
          className="p-1 rounded hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === "details" ? (
          <NodeDetails node={selectedNode} edges={edges} />
        ) : (
          <div className="p-4 space-y-6">
            {/* Graph Statistics */}
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="w-4 h-4 text-purple-400" />
                <h3 className="text-sm font-semibold text-purple-300">
                  Graph Statistics
                </h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-300">Total Elements:</span>
                  <span className="text-white font-semibold">22</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Connections:</span>
                  <span className="text-white font-semibold">35</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Strategic Pillars:</span>
                  <span className="text-white font-semibold">4</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Objectives:</span>
                  <span className="text-white font-semibold">13</span>
                </div>
              </div>
            </div>

            {/* Key Strategic Hubs */}
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-3">
                <Key className="w-4 h-4 text-purple-400" />
                <h3 className="text-sm font-semibold text-purple-300">
                  Key Strategic Hubs
                </h3>
              </div>
              <div className="space-y-2">
                {strategicHubs.map((hub, index) => (
                  <div key={hub.name} className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 w-4">
                      {index + 1}
                    </span>
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor:
                          typeColors[hub.type as keyof typeof typeColors],
                      }}
                    />
                    <span className="text-sm text-gray-300 flex-1 truncate">
                      {hub.name}
                    </span>
                    <span className="text-xs text-gray-400">
                      {hub.connections} connections
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Strategic Insights */}
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <h3 className="text-sm font-semibold text-purple-300">
                  AI Strategic Insights
                </h3>
              </div>
              <p className="text-sm text-gray-300">
                Select a node to see AI-powered insights about its strategic
                significance, implementation priorities, and relationships with
                other NDS3 elements.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* AI Chat */}
      <div className="border-t border-white/10">
        <AIChat />
      </div>
    </div>
  );
}
