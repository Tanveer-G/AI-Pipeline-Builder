import { 
  Node, 
  Edge, 
  ConnectionLineType, 
  BackgroundVariant, 
  MarkerType,
  EdgeMarker 
} from 'reactflow';
import { NodeData, NodeType } from './nodes';

export type PipelineNode = Node<NodeData>;
export type PipelineEdge = Edge;

export interface PipelineState {
  nodes: PipelineNode[];
  edges: PipelineEdge[];
  getNodeID: (type: NodeType) => string;
  addNode: (node: PipelineNode) => void;
  onNodesChange: any;
  onEdgesChange: any;
  onConnect: any;
}

export interface DropData {
  nodeType: NodeType;
}

// Re-export for convenience
export { ConnectionLineType, BackgroundVariant, MarkerType };
export type { EdgeMarker };