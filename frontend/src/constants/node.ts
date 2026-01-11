import { NodeType } from "../types/nodes";

export const GRID_SIZE = 20;

export const PRO_OPTIONS = { hideAttribution: true };

export const ALL_NODE_TYPES: NodeType[] = [
  'input',
  'output', 
  'llm',
  'text',
  'math',
  'conditional',
  'customInput',
  'customOutput',
];

export const NODE_TYPE_COLORS: Record<string, string> = {
  input: "#10b981",
  customInput: "#10b981",
  output: "#3b82f6",
  customOutput: "#3b82f6",
  llm: "#8b5cf6",
  text: "#f59e0b",
  math: "#f43f5e",
  conditional: "#06b6d4",
};

export const getNodeColor = (nodeType: NodeType): string => {
    const colors: Record<NodeType, string> = {
      input: "bg-emerald-100 border-emerald-300",
      output: "bg-blue-100 border-blue-300",
      llm: "bg-purple-100 border-purple-300",
      text: "bg-amber-100 border-amber-300",
      math: "bg-rose-100 border-rose-300",
      conditional: "bg-cyan-100 border-cyan-300",
      customInput: "bg-emerald-100 border-emerald-300",
      customOutput: "bg-blue-100 border-blue-300",
    };
    return colors[nodeType] || "bg-gray-100 border-gray-300";
  };