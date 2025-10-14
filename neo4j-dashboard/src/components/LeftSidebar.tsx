import { useState } from "react";
import { Search, Filter, Target, Network } from "lucide-react";
import Legend from "./Legend";
import StrategyTree from "./StrategyTree";
import type { GraphNode } from "../types/graph.js";

interface LeftSidebarProps {
  onNodeClick: (nodeId: string) => void;
  selectedNode: string | null;
  onFitToView: () => void;
  onTogglePathMode: () => void;
  isPathMode: boolean;
  nodes: GraphNode[];
  onSearch: (query: string) => void;
  onFilter: (type: string) => void;
}

export default function LeftSidebar({
  onNodeClick,
  selectedNode,
  onFitToView,
  onTogglePathMode,
  isPathMode,
  nodes,
  onSearch,
  onFilter,
}: LeftSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  const handleFilter = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const type = e.target.value;
    setFilterType(type);
    onFilter(type);
  };

  const nodeCount = nodes.length;
  const connectionCount = Math.floor(nodeCount * 1.5); // Mock calculation
  const highlightedCount = selectedNode ? 1 : 0;

  return (
    <div className="w-80 bg-black/20 backdrop-blur-xl border-r border-white/10 flex flex-col h-full">
      <div className="p-4 space-y-4 flex-1 overflow-y-auto">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search nodes..."
            value={searchQuery}
            onChange={handleSearch}
            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Filter */}
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <select
            value={filterType}
            onChange={handleFilter}
            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none"
          >
            <option value="all">All Nodes</option>
            <option value="root">Root</option>
            <option value="pillar">Pillar</option>
            <option value="objective">Objective</option>
            <option value="initiative">Initiative</option>
          </select>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={onFitToView}
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <Target className="w-4 h-4" />
            Fit to View
          </button>
          <button
            onClick={onTogglePathMode}
            className={`flex-1 px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors ${
              isPathMode
                ? "bg-green-600 hover:bg-green-700 text-white"
                : "bg-white/10 hover:bg-white/20 text-gray-300"
            }`}
          >
            <Network className="w-4 h-4" />
            Find Path
          </button>
        </div>

        {/* Legend */}
        <Legend />

        {/* Strategy Tree */}
        <StrategyTree onNodeClick={onNodeClick} selectedNode={selectedNode} />
      </div>

      {/* Footer Stats */}
      <div className="p-4 border-t border-white/10">
        <div className="flex justify-between text-sm text-gray-400">
          <span>Nodes: {nodeCount}</span>
          <span>Connections: {connectionCount}</span>
          <span>Highlighted: {highlightedCount}</span>
        </div>
      </div>
    </div>
  );
}
