import { describe, it, expect } from "vitest";
import { mockEdges } from "./mockEdges";
import { mockNodes } from "./mockNodes";

describe("mockEdges", () => {
  it("contains edges", () => {
    expect(mockEdges.length).toBeGreaterThan(0);
  });

  it("has unique edge IDs", () => {
    const ids = mockEdges.map((e) => e.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it("every edge has required fields", () => {
    for (const edge of mockEdges) {
      expect(edge.id).toBeTruthy();
      expect(edge.source).toBeTruthy();
      expect(edge.target).toBeTruthy();
      expect(edge.label).toBeTruthy();
    }
  });

  it("every edge references valid node IDs", () => {
    const nodeIds = new Set(mockNodes.map((n) => n.id));
    for (const edge of mockEdges) {
      expect(nodeIds.has(edge.source)).toBe(true);
      expect(nodeIds.has(edge.target)).toBe(true);
    }
  });

  it("contains pillar-to-objective 'includes' relationships", () => {
    const includesEdges = mockEdges.filter((e) => e.label === "includes");
    expect(includesEdges.length).toBeGreaterThan(0);
  });

  it("contains cross-pillar relationships", () => {
    const crossRelLabels = ["enables", "fosters", "drives", "sustains", "accelerates", "contributes-to", "supports"];
    const crossEdges = mockEdges.filter((e) => crossRelLabels.includes(e.label));
    expect(crossEdges.length).toBeGreaterThan(0);
  });

  it("no edge has same source and target", () => {
    for (const edge of mockEdges) {
      expect(edge.source).not.toBe(edge.target);
    }
  });
});
