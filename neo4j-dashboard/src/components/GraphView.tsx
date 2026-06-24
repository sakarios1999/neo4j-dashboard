import { useCallback, useState, useMemo } from "react";
import ReactFlow, {
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  BackgroundVariant,
  MiniMap,
} from "reactflow";
import type { Connection, Edge, Node } from "reactflow";
import "reactflow/dist/style.css";
import CustomNode from "./CustomNode.js";
import type { GraphNode, GraphEdge } from "../types/graph.js";
import { findShortestPath } from "../utils/pathfinding.js";

interface GraphViewProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
  selectedNode: string | null;
  onNodeClick: (nodeId: string) => void;
  isPathMode: boolean;
  searchQuery: string;
  filterType: string;
}

const nodeTypes = {
  custom: CustomNode,
};

export default function GraphView({
  nodes,
  edges,
  selectedNode,
  onNodeClick,
  isPathMode,
  searchQuery,
  filterType,
}: GraphViewProps) {
  const [pathStart, setPathStart] = useState<string | null>(null);
  const [pathEnd, setPathEnd] = useState<string | null>(null);
  const [highlightedPath, setHighlightedPath] = useState<string[]>([]);
  const [pathError, setPathError] = useState<string | null>(null);

  // Convert mock data to ReactFlow format
  const reactFlowNodes: Node[] = useMemo(() => {
    return nodes
      .filter((node) => {
        if (filterType !== "all" && node.type !== filterType) return false;
        if (
          searchQuery &&
          !node.label.toLowerCase().includes(searchQuery.toLowerCase())
        )
          return false;
        return true;
      })
      .map((node) => ({
        id: node.id,
        type: "custom",
        position: { x: Math.random() * 800, y: Math.random() * 600 },
        data: {
          label: node.label,
          type: node.type,
          selected: selectedNode === node.id,
        },
      }));
  }, [nodes, selectedNode, searchQuery, filterType]);

  const reactFlowEdges: Edge[] = useMemo(() => {
    return edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      label: edge.label,
      labelStyle: { fill: "#fff", fontSize: 10 },
      labelBgStyle: { fill: "rgba(0, 0, 0, 0.7)", rx: 4, ry: 4 },
      style: {
        stroke: highlightedPath.includes(edge.id) ? "#fff" : "#64748b",
        strokeWidth: highlightedPath.includes(edge.id) ? 3 : 2,
      },
    }));
  }, [edges, highlightedPath]);

  const [reactFlowNodesState, setNodes, onNodesChange] =
    useNodesState(reactFlowNodes);
  const [reactFlowEdgesState, setEdges, onEdgesChange] =
    useEdgesState(reactFlowEdges);

  // Update nodes when props change
  useMemo(() => {
    setNodes(reactFlowNodes);
  }, [reactFlowNodes, setNodes]);

  useMemo(() => {
    setEdges(reactFlowEdges);
  }, [reactFlowEdges, setEdges]);

  const onConnect = useCallback(
    (params: Connection) => {
      if (isPathMode) {
        if (!params.source || !params.target) {
          setPathError("Invalid connection: missing source or target node.");
          return;
        }
        if (!pathStart) {
          setPathStart(params.source);
          setPathError(null);
        } else if (!pathEnd && params.target !== pathStart) {
          setPathEnd(params.target);
          const path = findShortestPath(pathStart, params.target, edges);
          if (path) {
            setHighlightedPath(path.edges);
            setPathError(null);
          } else {
            setPathError(
              "No path found between the selected nodes."
            );
          }
        }
        return;
      }
      setEdges((eds) => addEdge(params, eds));
    },
    [isPathMode, pathStart, pathEnd, edges, setEdges]
  );

  const onNodeClickHandler = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      if (isPathMode) {
        if (!pathStart) {
          setPathStart(node.id);
          setPathError(null);
        } else if (!pathEnd && node.id !== pathStart) {
          setPathEnd(node.id);
          const path = findShortestPath(pathStart, node.id, edges);
          if (path) {
            setHighlightedPath(path.edges);
            setPathError(null);
          } else {
            setPathError(
              "No path found between the selected nodes."
            );
          }
        }
        return;
      }
      onNodeClick(node.id);
    },
    [isPathMode, pathStart, pathEnd, edges, onNodeClick]
  );

  const resetPathMode = useCallback(() => {
    setPathStart(null);
    setPathEnd(null);
    setHighlightedPath([]);
    setPathError(null);
  }, []);

  // Reset path mode when toggled off
  useMemo(() => {
    if (!isPathMode) {
      resetPathMode();
    }
  }, [isPathMode, resetPathMode]);

  return (
    <div className="flex-1 relative">
      <ReactFlow
        nodes={reactFlowNodesState}
        edges={reactFlowEdgesState}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClickHandler}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
        className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
        <Controls className="bg-black/50 border-white/10" />
        <MiniMap
          className="bg-black/50 border-white/10"
          nodeColor={(node) => {
            const colors = {
              root: "#ec4899",
              pillar: "#3b82f6",
              objective: "#10b981",
              initiative: "#8b5cf6",
            };
            return colors[node.data.type as keyof typeof colors] || "#64748b";
          }}
        />
      </ReactFlow>

      {/* Path Mode Instructions */}
      {isPathMode && (
        <div className="absolute top-4 left-4 glass-card p-3 max-w-xs">
          <div className="text-sm text-white">
            <div className="font-semibold mb-2">Path Finding Mode</div>
            <div className="text-gray-300 space-y-1">
              {!pathStart ? (
                <div>Click on the first node to start</div>
              ) : !pathEnd ? (
                <div>Click on the second node to find path</div>
              ) : (
                <div>Path found! Click "Find Path" again to reset</div>
              )}
            </div>
            {pathError && (
              <div className="mt-2 text-red-400 text-xs">{pathError}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
