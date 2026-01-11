import { Node } from 'reactflow';
import { NodeData, NodeType } from '../types/nodes';
import { DropData } from '../types/reactflow';
import { NODE_TYPE_COLORS } from "../constants/node";

export const getNodeInitialData = (nodeId: string, nodeType: NodeType): NodeData => {
  const baseData: NodeData = { id: nodeId, nodeType };

  switch (nodeType) {
    case "customInput":
      return {
        ...baseData,
        inputName: nodeId.replace("customInput-", "input_"),
        inputType: "Text",
      };
    case "customOutput":
      return {
        ...baseData,
        outputName: nodeId.replace("customOutput-", "output_"),
        outputType: "Text",
      };
    case "llm":
      return { ...baseData, model: "gpt-4", temperature: 0.7 };
    case "text":
      return { ...baseData, text: "{{input}}" };
    case "math":
      return { ...baseData, operation: "add" };
    case "conditional":
      return { ...baseData, condition: "equals", value: "" };
    default:
      return baseData;
  }
};

export const parseDropData = (data: string): DropData | null => {
  try {
    return JSON.parse(data) as DropData;
  } catch {
    return null;
  }
};

export const isValidNodeType = (
  nodeType: string,
  validTypes: string[]
): nodeType is NodeType => {
  return validTypes.includes(nodeType);
};

export const getNodeColor = (node: Node<NodeData>): string => {
  const type = node.type || "";
  return NODE_TYPE_COLORS[type] || "#6b7280";
};