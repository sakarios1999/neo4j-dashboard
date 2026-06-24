import { describe, it, expect } from "vitest";
import { findShortestPath } from "./pathfinding";
import type { GraphEdge } from "../types/graph";

const sampleEdges: GraphEdge[] = [
  { id: "e1", source: "A", target: "B", label: "connects" },
  { id: "e2", source: "B", target: "C", label: "connects" },
  { id: "e3", source: "C", target: "D", label: "connects" },
  { id: "e4", source: "A", target: "D", label: "shortcut" },
  { id: "e5", source: "B", target: "E", label: "connects" },
];

describe("findShortestPath", () => {
  it("returns null when start node is not in the graph", () => {
    const result = findShortestPath("X", "B", sampleEdges);
    expect(result).toBeNull();
  });

  it("returns null when end node is not in the graph", () => {
    const result = findShortestPath("A", "Z", sampleEdges);
    expect(result).toBeNull();
  });

  it("returns null when no path exists between disconnected nodes", () => {
    const disconnectedEdges: GraphEdge[] = [
      { id: "e1", source: "A", target: "B", label: "connects" },
      { id: "e2", source: "C", target: "D", label: "connects" },
    ];
    const result = findShortestPath("A", "D", disconnectedEdges);
    expect(result).toBeNull();
  });

  it("returns a single-node path when start equals end", () => {
    const result = findShortestPath("A", "A", sampleEdges);
    expect(result).toEqual({ nodes: ["A"], edges: [] });
  });

  it("finds direct path between adjacent nodes", () => {
    const result = findShortestPath("A", "B", sampleEdges);
    expect(result).not.toBeNull();
    expect(result!.nodes).toEqual(["A", "B"]);
    expect(result!.edges).toEqual(["e1"]);
  });

  it("finds shortest path preferring fewer hops", () => {
    // A->D directly via e4 (1 hop) vs A->B->C->D (3 hops)
    const result = findShortestPath("A", "D", sampleEdges);
    expect(result).not.toBeNull();
    expect(result!.nodes).toEqual(["A", "D"]);
    expect(result!.edges).toEqual(["e4"]);
  });

  it("works in reverse direction (undirected graph)", () => {
    const result = findShortestPath("D", "A", sampleEdges);
    expect(result).not.toBeNull();
    expect(result!.nodes).toEqual(["D", "A"]);
    expect(result!.edges).toEqual(["e4"]);
  });

  it("finds multi-hop path when needed", () => {
    const result = findShortestPath("A", "E", sampleEdges);
    expect(result).not.toBeNull();
    expect(result!.nodes).toEqual(["A", "B", "E"]);
    expect(result!.edges).toEqual(["e1", "e5"]);
  });

  it("handles empty edges array", () => {
    const result = findShortestPath("A", "B", []);
    expect(result).toBeNull();
  });

  it("handles a single edge", () => {
    const singleEdge: GraphEdge[] = [
      { id: "e1", source: "X", target: "Y", label: "only" },
    ];
    const result = findShortestPath("X", "Y", singleEdge);
    expect(result).not.toBeNull();
    expect(result!.nodes).toEqual(["X", "Y"]);
    expect(result!.edges).toEqual(["e1"]);
  });

  it("handles cyclic graphs without infinite looping", () => {
    const cyclicEdges: GraphEdge[] = [
      { id: "e1", source: "A", target: "B", label: "connects" },
      { id: "e2", source: "B", target: "C", label: "connects" },
      { id: "e3", source: "C", target: "A", label: "connects" },
      { id: "e4", source: "C", target: "D", label: "connects" },
    ];
    const result = findShortestPath("A", "D", cyclicEdges);
    expect(result).not.toBeNull();
    // A->C (via e3 undirected) then C->D (via e4) is shortest (2 hops)
    expect(result!.nodes).toEqual(["A", "C", "D"]);
    expect(result!.edges).toEqual(["e3", "e4"]);
  });

  it("finds path through complex graph with multiple possible routes", () => {
    const complexEdges: GraphEdge[] = [
      { id: "e1", source: "A", target: "B", label: "connects" },
      { id: "e2", source: "A", target: "C", label: "connects" },
      { id: "e3", source: "B", target: "D", label: "connects" },
      { id: "e4", source: "C", target: "D", label: "connects" },
      { id: "e5", source: "D", target: "E", label: "connects" },
    ];
    const result = findShortestPath("A", "E", complexEdges);
    expect(result).not.toBeNull();
    // A -> B -> D -> E or A -> C -> D -> E (both 4 nodes, 3 edges)
    expect(result!.nodes.length).toBe(4);
    expect(result!.nodes[0]).toBe("A");
    expect(result!.nodes[result!.nodes.length - 1]).toBe("E");
  });
});
