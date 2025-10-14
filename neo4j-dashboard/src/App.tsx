import { useState, useMemo } from "react";
import WelcomeModal from "./components/WelcomeModal.js";
import Header from "./components/Header.js";
import LeftSidebar from "./components/LeftSidebar.js";
import RightSidebar from "./components/RightSidebar.js";
import GraphView from "./components/GraphView.js";
import { mockNodes } from "./data/mockNodes.js";
import { mockEdges } from "./data/mockEdges.js";
import type { GraphNode } from "./types/graph.js";

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [isPathMode, setIsPathMode] = useState(false);
  const [isRightSidebarCollapsed, setIsRightSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");

  const selectedNode = useMemo(() => {
    return mockNodes.find((node) => node.id === selectedNodeId) || null;
  }, [selectedNodeId]);

  const handleNodeClick = (nodeId: string) => {
    setSelectedNodeId(nodeId);
  };

  const handleFitToView = () => {
    // This would trigger ReactFlow's fitView
    console.log("Fit to view");
  };

  const handleTogglePathMode = () => {
    setIsPathMode(!isPathMode);
  };

  const handleToggleAI = () => {
    console.log("Toggle AI");
  };

  const handleViewDocument = () => {
    console.log("View Document");
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilter = (type: string) => {
    setFilterType(type);
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <WelcomeModal
        isOpen={showWelcome}
        onClose={() => setShowWelcome(false)}
      />

      <Header onToggleAI={handleToggleAI} onViewDocument={handleViewDocument} />

      <div className="flex-1 flex overflow-hidden">
        <LeftSidebar
          onNodeClick={handleNodeClick}
          selectedNode={selectedNodeId}
          onFitToView={handleFitToView}
          onTogglePathMode={handleTogglePathMode}
          isPathMode={isPathMode}
          nodes={mockNodes}
          onSearch={handleSearch}
          onFilter={handleFilter}
        />

        <GraphView
          nodes={mockNodes}
          edges={mockEdges}
          selectedNode={selectedNodeId}
          onNodeClick={handleNodeClick}
          isPathMode={isPathMode}
          searchQuery={searchQuery}
          filterType={filterType}
        />

        <RightSidebar
          selectedNode={selectedNode}
          edges={mockEdges}
          isCollapsed={isRightSidebarCollapsed}
          onToggleCollapse={() =>
            setIsRightSidebarCollapsed(!isRightSidebarCollapsed)
          }
        />
      </div>
    </div>
  );
}

export default App;
