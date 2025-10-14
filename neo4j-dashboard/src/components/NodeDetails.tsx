import type { GraphNode } from "../types/graph.js";
import type { GraphEdge } from "../types/graph.js";

interface NodeDetailsProps {
  node: GraphNode | null;
  edges: GraphEdge[];
}

const typeColors = {
  root: "bg-pink-500",
  pillar: "bg-blue-500",
  objective: "bg-green-500",
  initiative: "bg-purple-500",
};

export default function NodeDetails({ node, edges }: NodeDetailsProps) {
  if (!node) {
    return (
      <div className="p-6 text-center text-gray-400">
        <p>Select a node to view its details</p>
      </div>
    );
  }

  const incoming = edges.filter((e) => e.target === node.id).length;
  const outgoing = edges.filter((e) => e.source === node.id).length;
  const total = incoming + outgoing;

  return (
    <div className="p-4 space-y-4">
      <div>
        <span
          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold text-white ${
            typeColors[node.type]
          }`}
        >
          {node.type.toUpperCase()}
        </span>
      </div>

      <div>
        <h2 className="text-xl font-bold text-white mb-2">{node.label}</h2>
        <p className="text-sm text-gray-300">{node.description}</p>
      </div>

      <div className="glass-card p-4 space-y-3">
        <h3 className="text-sm font-semibold text-purple-300">Quick Stats</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-2xl font-bold text-white">{incoming}</div>
            <div className="text-xs text-gray-400">Incoming</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">{outgoing}</div>
            <div className="text-xs text-gray-400">Outgoing</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">{total}</div>
            <div className="text-xs text-gray-400">Total Links</div>
          </div>
        </div>
      </div>

      {node.details && (
        <div className="glass-card p-4">
          <h3 className="text-sm font-semibold text-purple-300 mb-2">
            Details
          </h3>
          <p className="text-sm text-gray-300">{node.details}</p>
        </div>
      )}
    </div>
  );
}
