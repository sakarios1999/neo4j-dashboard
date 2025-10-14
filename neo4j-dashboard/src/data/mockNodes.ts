import type { GraphNode } from "../types/graph.js";

export const mockNodes: GraphNode[] = [
  // Root
  {
    id: "qatar-vision-2030",
    type: "root",
    label: "Qatar Vision 2030",
    description:
      "Qatar's National Development Strategy vision for a sustainable and prosperous future",
    details:
      "The overarching framework guiding Qatar's development across all sectors",
  },
  {
    id: "nds3-2024-2030",
    type: "root",
    label: "Qatar NDS3 2024-2030",
    description: "Third National Development Strategy implementation framework",
    details: "Strategic roadmap for achieving Qatar Vision 2030 goals",
  },

  // Pillars
  {
    id: "human-development",
    type: "pillar",
    label: "Human Development",
    description: "Building capable and healthy individuals",
    details: "Focus on education, healthcare, sports, and social development",
  },
  {
    id: "social-development",
    type: "pillar",
    label: "Social Development",
    description: "Strengthening social cohesion and cultural heritage",
    details:
      "Promoting family values, cultural identity, and community wellbeing",
  },
  {
    id: "economic-development",
    type: "pillar",
    label: "Economic Development",
    description: "Building a diversified, competitive economy",
    details:
      "Fostering innovation, entrepreneurship, and sustainable economic growth",
  },
  {
    id: "environmental-development",
    type: "pillar",
    label: "Environmental Development",
    description: "Ensuring environmental sustainability",
    details: "Protecting natural resources and promoting climate action",
  },

  // Objectives
  {
    id: "education-excellence",
    type: "objective",
    label: "Education Excellence",
    description: "World-class education system",
    details:
      "Developing a knowledge-based society through quality education at all levels",
  },
  {
    id: "healthcare-quality",
    type: "objective",
    label: "Healthcare Quality",
    description: "Advanced healthcare services",
    details: "Providing accessible, high-quality healthcare for all residents",
  },
  {
    id: "sports-wellness",
    type: "objective",
    label: "Sports & Wellness",
    description: "Active and healthy lifestyle promotion",
    details: "Encouraging physical activity and sports participation",
  },
  {
    id: "family-cohesion",
    type: "objective",
    label: "Family Cohesion",
    description: "Strong family structures",
    details: "Supporting family unity and intergenerational bonds",
  },
  {
    id: "cultural-heritage",
    type: "objective",
    label: "Cultural Heritage",
    description: "Preserving Qatari identity and values",
    details: "Protecting and promoting Qatar's rich cultural heritage",
  },
  {
    id: "social-welfare",
    type: "objective",
    label: "Social Welfare",
    description: "Comprehensive social protection",
    details: "Ensuring wellbeing and security for all community members",
  },
  {
    id: "economic-diversification",
    type: "objective",
    label: "Economic Diversification",
    description: "Reducing reliance on hydrocarbons",
    details: "Developing diverse economic sectors for sustainable growth",
  },
  {
    id: "innovation-rd",
    type: "objective",
    label: "Innovation & R&D",
    description: "Leading in research and innovation",
    details: "Fostering a culture of innovation and technological advancement",
  },
  {
    id: "entrepreneurship",
    type: "objective",
    label: "Entrepreneurship",
    description: "Thriving entrepreneurial ecosystem",
    details: "Supporting startups and SMEs for economic growth",
  },
  {
    id: "digital-economy",
    type: "objective",
    label: "Digital Economy",
    description: "Advanced digital infrastructure",
    details: "Building a digitally mature economy with cutting-edge technology",
  },
  {
    id: "talent-development",
    type: "objective",
    label: "Talent Development",
    description: "Skilled and competitive workforce",
    details: "Developing national talent for a knowledge economy",
  },
  {
    id: "climate-action",
    type: "objective",
    label: "Climate Action",
    description: "Environmental sustainability initiatives",
    details: "Addressing climate change through mitigation and adaptation",
  },
  {
    id: "resource-management",
    type: "objective",
    label: "Resource Management",
    description: "Sustainable resource utilization",
    details: "Efficient management of natural resources",
  },
  {
    id: "sustainability-goals",
    type: "objective",
    label: "Sustainability Goals",
    description: "Achieving UN SDGs",
    details: "Aligning national strategy with global sustainability targets",
  },
  {
    id: "biodiversity-protection",
    type: "objective",
    label: "Biodiversity Protection",
    description: "Protecting natural ecosystems",
    details: "Preserving biodiversity and natural habitats",
  },

  // Initiatives
  {
    id: "digital-transformation",
    type: "initiative",
    label: "Digital Transformation",
    description: "Comprehensive digitalization across sectors",
    details: "Implementing smart technologies and digital solutions nationwide",
  },
];
