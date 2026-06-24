import { useState } from "react";
import { BarChart3, Key, Sparkles, X } from "lucide-react";
import NodeDetails from "./NodeDetails";
import AIChat from "./AIChat";
import SectionCard from "./ui/SectionCard";
import TabButton from "./ui/TabButton";
import StatRow from "./ui/StatRow";
import type { GraphNode, GraphEdge } from "../types/graph.js";
import { NODE_TYPE_HEX_COLORS } from "../utils/nodeColors.js";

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


  return (
    <div className="w-96 bg-black/20 backdrop-blur-xl border-l border-white/10 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex gap-2">
          <TabButton
            label="Insights"
            isActive={activeTab === "insights"}
            onClick={() => setActiveTab("insights")}
          />
          <TabButton
            label="Details"
            isActive={activeTab === "details"}
            onClick={() => setActiveTab("details")}
          />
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
            <SectionCard icon={<BarChart3 className="w-4 h-4" />} title="Graph Statistics">
              <div className="space-y-2 text-sm">
                <StatRow label="Total Elements:" value={22} />
                <StatRow label="Connections:" value={35} />
                <StatRow label="Strategic Pillars:" value={4} />
                <StatRow label="Objectives:" value={13} />
              </div>
            </SectionCard>

            {/* Key Strategic Hubs */}
            <SectionCard icon={<Key className="w-4 h-4" />} title="Key Strategic Hubs">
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
                          NODE_TYPE_HEX_COLORS[hub.type as keyof typeof NODE_TYPE_HEX_COLORS],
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
            </SectionCard>

            {/* AI Strategic Insights */}
            <SectionCard icon={<Sparkles className="w-4 h-4" />} title="AI Strategic Insights">
              <p className="text-sm text-gray-300">
                Select a node to see AI-powered insights about its strategic
                significance, implementation priorities, and relationships with
                other NDS3 elements.
              </p>
            </SectionCard>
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
