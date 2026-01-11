import { create } from "zustand";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
  NodeChange,
  EdgeChange,
  Connection,
  Edge,
  EdgeMarker,
} from "reactflow";
import { NodeType, NodeData } from "../types/nodes";
import { PipelineNode, PipelineEdge } from "../types/reactflow";
import { ALL_NODE_TYPES } from "../constants/node";

const initialNodeIDs = ALL_NODE_TYPES.reduce((acc, type) => {
  acc[type] = 0;
  return acc;
}, {} as Record<NodeType, number>);

interface PipelineStore {
  nodes: PipelineNode[];
  edges: PipelineEdge[];
  nodeIDs: Record<NodeType, number>;
  getNodeID: (type: NodeType) => string;
  addNode: (node: PipelineNode) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  addEdgeToStore: (connection: Connection) => void;
  removeEdgeById: (edgeId: string) => void;
  removeEdgesByNodeId: (nodeId: string) => void;
  removeEdgesByHandle: (nodeId: string, handleId: string) => void;
  getEdgesByNodeId: (nodeId: string) => {
    incoming: PipelineEdge[];
    outgoing: PipelineEdge[];
  };
  getNodeById: (nodeId: string) => PipelineNode | undefined;
  getIncomingEdges: (nodeId: string) => PipelineEdge[];
  getIncomingSourceValues: (
    nodeId: string
  ) => { sourceNodeId: string; sourceHandle?: string; value: any }[];
  updateNodeField: (nodeId: string, fieldName: string, fieldValue: any) => void;
  updateNodeData: (nodeId: string, data: Partial<NodeData>) => void;
  removeNode: (nodeId: string) => void;
  clearPipeline: () => void;
  getPipelineData: () => { nodes: PipelineNode[]; edges: PipelineEdge[] };
}

export const usePipelineStore = create<PipelineStore>((set, get) => ({
  nodes: [],
  edges: [],
  nodeIDs: initialNodeIDs,

  getNodeID: (type: NodeType) => {
    const currentIDs = { ...get().nodeIDs };
    currentIDs[type] = (currentIDs[type] || 0) + 1;
    set({ nodeIDs: currentIDs });
    return `${type}-${currentIDs[type]}`;
  },

  addNode: (node: PipelineNode) => {
    set((state) => ({
      nodes: [...state.nodes, node],
    }));
  },

  onNodesChange: (changes: NodeChange[]) => {
    set((state) => ({
      nodes: applyNodeChanges(changes, state.nodes) as PipelineNode[],
    }));
  },

  onEdgesChange: (changes: EdgeChange[]) => {
    set((state) => ({
      edges: applyEdgeChanges(changes, state.edges),
    }));
  },

  addEdgeToStore: (connection: Connection) => {
    if (!connection.source || !connection.target) {
      console.warn("Invalid connection: missing source or target", connection);
      return;
    }

    const state = get();

    // More comprehensive duplicate check
    const duplicate = state.edges.find((e) => {
      const sameConnection =
        e.source === connection.source &&
        e.target === connection.target &&
        (e.sourceHandle ?? null) === (connection.sourceHandle ?? null) &&
        (e.targetHandle ?? null) === (connection.targetHandle ?? null);

      // Also check if target handle is already occupied
      const targetHandleOccupied =
        e.target === connection.target &&
        e.targetHandle === connection.targetHandle;

      return sameConnection || targetHandleOccupied;
    });

    if (duplicate) {
      console.warn("Duplicate or conflicting connection detected");
      return;
    }

    const edgeId = `edge-${connection.source}-${
      connection.sourceHandle || "out"
    }-${connection.target}-${connection.targetHandle || "in"}`;

    const edge: Edge = {
      id: edgeId,
      source: connection.source,
      target: connection.target,
      sourceHandle: connection.sourceHandle || undefined,
      targetHandle: connection.targetHandle || undefined,
      type: "smoothstep",
      animated: true,
      markerEnd: {
        type: MarkerType.ArrowClosed,
        width: 20,
        height: 20,
      } as EdgeMarker,
      style: {
        strokeWidth: 2,
        stroke: "#6b7280",
      },
    };

    set((s) => ({
      edges: addEdge(edge, s.edges),
    }));
  },

  removeEdgeById: (edgeId: string) => {
    set((state) => ({
      edges: state.edges.filter((e) => e.id !== edgeId),
    }));
  },

  removeEdgesByNodeId: (nodeId: string) => {
    set((state) => ({
      edges: state.edges.filter(
        (e) => e.source !== nodeId && e.target !== nodeId
      ),
    }));
  },

  removeEdgesByHandle: (nodeId: string, handleId: string) => {
    set((state) => ({
      edges: state.edges.filter(
        (e) =>
          !(e.source === nodeId && e.sourceHandle === handleId) &&
          !(e.target === nodeId && e.targetHandle === handleId)
      ),
    }));
  },

  getEdgesByNodeId: (nodeId: string) => {
    const state = get();
    return {
      incoming: state.edges.filter((e) => e.target === nodeId),
      outgoing: state.edges.filter((e) => e.source === nodeId),
    };
  },

  onConnect: (connection: Connection) => {
    get().addEdgeToStore(connection);
  },

  getNodeById: (nodeId: string) => {
    const state = get();
    return state.nodes.find((n) => n.id === nodeId);
  },

  getIncomingEdges: (nodeId: string) => {
    const state = get();
    return state.edges.filter((e) => e.target === nodeId);
  },

  getIncomingSourceValues: (nodeId: string) => {
    const { edges, nodes } = get();

    return edges
      .filter((edge) => edge.target === nodeId)
      .map((edge) => {
        const sourceNode = nodes.find((n) => n.id === edge.source);

        // Extract value based on handle or node type
        let value = null;
        if (sourceNode) {
          // Check if there's a specific output value for the handle
          if (
            edge.sourceHandle &&
            sourceNode.data?.outputs?.[edge.sourceHandle]
          ) {
            value = sourceNode.data.outputs[edge.sourceHandle];
          } else if (sourceNode.data?.output) {
            value = sourceNode.data.output;
          } else if (sourceNode.data?.value) {
            value = sourceNode.data.value;
          } else {
            value = sourceNode.data;
          }
        }

        return {
          sourceNodeId: edge.source,
          sourceHandle: edge.sourceHandle ?? undefined,
          value,
        };
      });
  },

  updateNodeField: (nodeId: string, fieldName: string, fieldValue: any) => {
    set((state) => ({
      nodes: state.nodes.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: { ...node.data, [fieldName]: fieldValue },
          };
        }
        return node;
      }),
    }));
  },

  updateNodeData: (nodeId: string, data: Partial<NodeData>) => {
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, ...data } } : node
      ),
    }));
  },

  removeNode: (nodeId: string) => {
    set((state) => ({
      nodes: state.nodes.filter((node) => node.id !== nodeId),
      edges: state.edges.filter(
        (edge) => edge.source !== nodeId && edge.target !== nodeId
      ),
    }));
  },

  clearPipeline: () => {
    set({
      nodes: [],
      edges: [],
      nodeIDs: initialNodeIDs,
    });
  },

  getPipelineData: () => {
    const state = get();
    return {
      nodes: state.nodes,
      edges: state.edges,
    };
  },
}));

export const pipelineSelector = (state: PipelineStore) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  addEdgeToStore: state.addEdgeToStore,
  removeEdgeById: state.removeEdgeById,
  getNodeById: state.getNodeById,
  getIncomingEdges: state.getIncomingEdges,
  getIncomingSourceValues: state.getIncomingSourceValues,
});
