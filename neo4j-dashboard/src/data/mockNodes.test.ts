import { describe, it, expect } from "vitest";
import { mockNodes } from "./mockNodes";

describe("mockNodes", () => {
  it("contains nodes", () => {
    expect(mockNodes.length).toBeGreaterThan(0);
  });

  it("has unique node IDs", () => {
    const ids = mockNodes.map((n) => n.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it("every node has required fields", () => {
    for (const node of mockNodes) {
      expect(node.id).toBeTruthy();
      expect(node.type).toBeTruthy();
      expect(node.label).toBeTruthy();
      expect(node.description).toBeTruthy();
    }
  });

  it("every node type is valid", () => {
    const validTypes = ["root", "pillar", "objective", "initiative"];
    for (const node of mockNodes) {
      expect(validTypes).toContain(node.type);
    }
  });

  it("contains root nodes", () => {
    const roots = mockNodes.filter((n) => n.type === "root");
    expect(roots.length).toBeGreaterThan(0);
  });

  it("contains pillar nodes", () => {
    const pillars = mockNodes.filter((n) => n.type === "pillar");
    expect(pillars.length).toBe(4);
  });

  it("contains objective nodes", () => {
    const objectives = mockNodes.filter((n) => n.type === "objective");
    expect(objectives.length).toBeGreaterThan(0);
  });

  it("contains initiative nodes", () => {
    const initiatives = mockNodes.filter((n) => n.type === "initiative");
    expect(initiatives.length).toBeGreaterThan(0);
  });

  it("has expected pillar names", () => {
    const pillarLabels = mockNodes
      .filter((n) => n.type === "pillar")
      .map((n) => n.label);
    expect(pillarLabels).toContain("Human Development");
    expect(pillarLabels).toContain("Social Development");
    expect(pillarLabels).toContain("Economic Development");
    expect(pillarLabels).toContain("Environmental Development");
  });
});
