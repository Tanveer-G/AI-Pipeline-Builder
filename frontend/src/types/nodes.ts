export interface NodeData {
  id: string;
  nodeType: NodeType;
  [key: string]: any;
}

export type NodeType = 
  | 'input'
  | 'output' 
  | 'llm'
  | 'text'
  | 'math'
  | 'conditional'
  | 'customInput'
  | 'customOutput';

export interface NodeHandle {
  id: string;
  type: 'source' | 'target';
  position: 'left' | 'right' | 'top' | 'bottom';
  style?: React.CSSProperties;
  className?: string;
}

export interface BaseNodeProps {
  id: string;
  type: NodeType;
  data: NodeData;
  selected?: boolean;
}

export interface NodeTypeConfig {
  title: string;
  defaultData: Record<string, any>;
  minWidth?: number;
  minHeight?: number;
  getHandles?: (id: string, data: NodeData) => NodeHandle[];
  renderContent: (props: {
    data: NodeData;
    onChange: (field: string, value: any) => void;
    id: string;
  }) => React.ReactNode;
  className?: string;
  style?: React.CSSProperties | ((data: NodeData) => React.CSSProperties);
}