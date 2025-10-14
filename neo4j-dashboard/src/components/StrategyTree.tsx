import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { mockNodes } from "../data/mockNodes.js";
import { mockEdges } from "../data/mockEdges.js";

interface StrategyTreeProps {
  onNodeClick: (nodeId: string) => void;
  selectedNode: string | null;
}

export default function StrategyTree({
  onNodeClick,
  selectedNode,
}: StrategyTreeProps) {
  const [expandedPillars, setExpandedPillars] = useState<Set<string>>(
    new Set(["human-development"])
  );

  const togglePillar = (pillarId: string) => {
    const newExpanded = new Set(expandedPillars);
    if (newExpanded.has(pillarId)) {
      newExpanded.delete(pillarId);
    } else {
      newExpanded.add(pillarId);
    }
    setExpandedPillars(newExpanded);
  };

  const pillars = mockNodes.filter((n) => n.type === "pillar");

  const getObjectivesForPillar = (pillarId: string) => {
    const objectiveIds = mockEdges
      .filter((e) => e.source === pillarId && e.label === "includes")
      .map((e) => e.target);
    return mockNodes.filter((n) => objectiveIds.includes(n.id));
  };

  return (
    <div className="glass-panel p-4 space-y-2">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-purple-300">
          Strategy Overview
        </h3>
        <span className="text-xs px-2 py-1 bg-purple-500/30 rounded text-purple-200">
          Qatar NDS3
        </span>
      </div>

      <div className="text-xs text-gray-400 mb-2">2024-2030</div>

      <div className="space-y-1">
        {pillars.map((pillar) => {
          const isExpanded = expandedPillars.has(pillar.id);
          const objectives = getObjectivesForPillar(pillar.id);

          return (
            <div key={pillar.id}>
              <button
                onClick={() => togglePillar(pillar.id)}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-left text-sm transition-colors ${
                  selectedNode === pillar.id
                    ? "bg-blue-500/30 text-white"
                    : "hover:bg-white/5 text-gray-300"
                }`}
              >
                {isExpanded ? (
                  <ChevronDown size={14} />
                ) : (
                  <ChevronRight size={14} />
                )}
                <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                <span className="flex-1 truncate">{pillar.label}</span>
              </button>

              {isExpanded && (
                <div className="ml-6 mt-1 space-y-1">
                  {objectives.map((objective) => (
                    <button
                      key={objective.id}
                      onClick={() => onNodeClick(objective.id)}
                      className={`w-full flex items-center gap-2 px-2 py-1 rounded text-left text-xs transition-colors ${
                        selectedNode === objective.id
                          ? "bg-green-500/30 text-white"
                          : "hover:bg-white/5 text-gray-400"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                      <span className="flex-1 truncate">{objective.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
