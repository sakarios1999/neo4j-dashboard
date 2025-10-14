import type { GraphEdge } from "../types/graph.js";

export const mockEdges: GraphEdge[] = [
  // Root connections
  {
    id: "e1",
    source: "qatar-vision-2030",
    target: "nds3-2024-2030",
    label: "guides",
  },

  // NDS3 to Pillars
  {
    id: "e2",
    source: "nds3-2024-2030",
    target: "human-development",
    label: "includes",
  },
  {
    id: "e3",
    source: "nds3-2024-2030",
    target: "social-development",
    label: "includes",
  },
  {
    id: "e4",
    source: "nds3-2024-2030",
    target: "economic-development",
    label: "includes",
  },
  {
    id: "e5",
    source: "nds3-2024-2030",
    target: "environmental-development",
    label: "includes",
  },

  // Human Development to Objectives
  {
    id: "e6",
    source: "human-development",
    target: "education-excellence",
    label: "includes",
  },
  {
    id: "e7",
    source: "human-development",
    target: "healthcare-quality",
    label: "includes",
  },
  {
    id: "e8",
    source: "human-development",
    target: "sports-wellness",
    label: "includes",
  },

  // Social Development to Objectives
  {
    id: "e9",
    source: "social-development",
    target: "family-cohesion",
    label: "includes",
  },
  {
    id: "e10",
    source: "social-development",
    target: "cultural-heritage",
    label: "includes",
  },
  {
    id: "e11",
    source: "social-development",
    target: "social-welfare",
    label: "includes",
  },

  // Economic Development to Objectives
  {
    id: "e12",
    source: "economic-development",
    target: "economic-diversification",
    label: "includes",
  },
  {
    id: "e13",
    source: "economic-development",
    target: "innovation-rd",
    label: "includes",
  },
  {
    id: "e14",
    source: "economic-development",
    target: "entrepreneurship",
    label: "includes",
  },
  {
    id: "e15",
    source: "economic-development",
    target: "digital-economy",
    label: "includes",
  },

  // Environmental Development to Objectives
  {
    id: "e16",
    source: "environmental-development",
    target: "climate-action",
    label: "includes",
  },
  {
    id: "e17",
    source: "environmental-development",
    target: "resource-management",
    label: "includes",
  },
  {
    id: "e18",
    source: "environmental-development",
    target: "sustainability-goals",
    label: "includes",
  },
  {
    id: "e19",
    source: "environmental-development",
    target: "biodiversity-protection",
    label: "includes",
  },

  // Cross-pillar relationships
  {
    id: "e20",
    source: "education-excellence",
    target: "talent-development",
    label: "enables",
  },
  {
    id: "e21",
    source: "innovation-rd",
    target: "entrepreneurship",
    label: "fosters",
  },
  {
    id: "e22",
    source: "innovation-rd",
    target: "digital-economy",
    label: "drives",
  },
  {
    id: "e23",
    source: "digital-economy",
    target: "digital-transformation",
    label: "enables",
  },
  {
    id: "e24",
    source: "talent-development",
    target: "digital-economy",
    label: "sustains",
  },
  {
    id: "e25",
    source: "entrepreneurship",
    target: "digital-economy",
    label: "accelerates",
  },
  {
    id: "e26",
    source: "digital-transformation",
    target: "innovation-rd",
    label: "contributes-to",
  },
  {
    id: "e27",
    source: "economic-diversification",
    target: "entrepreneurship",
    label: "drives",
  },
  {
    id: "e28",
    source: "innovation-rd",
    target: "economic-diversification",
    label: "supports",
  },
];
