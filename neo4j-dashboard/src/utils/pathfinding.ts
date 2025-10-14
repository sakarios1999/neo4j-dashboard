import type { GraphEdge } from "../types/graph.js";

export interface PathResult {
  nodes: string[];
  edges: string[];
}

export function findShortestPath(
  start: string,
  end: string,
  edges: GraphEdge[]
): PathResult | null {
  // Build adjacency list (undirected graph)
  const graph = new Map<string, Array<{ node: string; edgeId: string }>>();

  edges.forEach((edge) => {
    if (!graph.has(edge.source)) {
      graph.set(edge.source, []);
    }
    if (!graph.has(edge.target)) {
      graph.set(edge.target, []);
    }
    graph.get(edge.source)!.push({ node: edge.target, edgeId: edge.id });
    graph.get(edge.target)!.push({ node: edge.source, edgeId: edge.id });
  });

  // BFS to find shortest path
  const queue: Array<{ node: string; path: string[]; edgePath: string[] }> = [
    { node: start, path: [start], edgePath: [] },
  ];
  const visited = new Set<string>([start]);

  while (queue.length > 0) {
    const current = queue.shift()!;

    if (current.node === end) {
      return {
        nodes: current.path,
        edges: current.edgePath,
      };
    }

    const neighbors = graph.get(current.node) || [];
    for (const { node, edgeId } of neighbors) {
      if (!visited.has(node)) {
        visited.add(node);
        queue.push({
          node,
          path: [...current.path, node],
          edgePath: [...current.edgePath, edgeId],
        });
      }
    }
  }

  return null; // No path found
}
