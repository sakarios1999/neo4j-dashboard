import { describe, it, expect } from "vitest";
import { render, screen } from "../test/test-utils";
import NodeDetails from "./NodeDetails";
import type { GraphNode, GraphEdge } from "../types/graph";

const mockNode: GraphNode = {
  id: "test-node",
  type: "pillar",
  label: "Test Pillar",
  description: "A test description",
  details: "Detailed info about this pillar",
};

const mockEdges: GraphEdge[] = [
  { id: "e1", source: "other-node", target: "test-node", label: "incoming" },
  { id: "e2", source: "other-node2", target: "test-node", label: "incoming" },
  { id: "e3", source: "test-node", target: "another-node", label: "outgoing" },
];

describe("NodeDetails", () => {
  it("shows placeholder when no node is selected", () => {
    render(<NodeDetails node={null} edges={[]} />);
    expect(
      screen.getByText("Select a node to view its details")
    ).toBeInTheDocument();
  });

  it("displays node label and description", () => {
    render(<NodeDetails node={mockNode} edges={mockEdges} />);
    expect(screen.getByText("Test Pillar")).toBeInTheDocument();
    expect(screen.getByText("A test description")).toBeInTheDocument();
  });

  it("displays node type badge", () => {
    render(<NodeDetails node={mockNode} edges={mockEdges} />);
    expect(screen.getByText("PILLAR")).toBeInTheDocument();
  });

  it("calculates incoming connections correctly", () => {
    render(<NodeDetails node={mockNode} edges={mockEdges} />);
    expect(screen.getByText("2")).toBeInTheDocument(); // 2 incoming
    expect(screen.getByText("Incoming")).toBeInTheDocument();
  });

  it("calculates outgoing connections correctly", () => {
    render(<NodeDetails node={mockNode} edges={mockEdges} />);
    expect(screen.getByText("1")).toBeInTheDocument(); // 1 outgoing
    expect(screen.getByText("Outgoing")).toBeInTheDocument();
  });

  it("calculates total connections correctly", () => {
    render(<NodeDetails node={mockNode} edges={mockEdges} />);
    expect(screen.getByText("3")).toBeInTheDocument(); // 2 + 1 = 3
    expect(screen.getByText("Total Links")).toBeInTheDocument();
  });

  it("displays details section when node has details", () => {
    render(<NodeDetails node={mockNode} edges={mockEdges} />);
    expect(
      screen.getByText("Detailed info about this pillar")
    ).toBeInTheDocument();
  });

  it("does not display details section when node has no details", () => {
    const nodeWithoutDetails: GraphNode = {
      id: "no-details",
      type: "objective",
      label: "No Details",
      description: "Desc",
    };
    render(<NodeDetails node={nodeWithoutDetails} edges={mockEdges} />);
    expect(
      screen.queryByText("Detailed info about this pillar")
    ).not.toBeInTheDocument();
  });

  it("shows zero counts when node has no connections", () => {
    render(<NodeDetails node={mockNode} edges={[]} />);
    const zeros = screen.getAllByText("0");
    expect(zeros.length).toBe(3); // incoming, outgoing, total all 0
  });
});
