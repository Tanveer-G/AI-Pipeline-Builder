import { NodeTypeConfig, NodeData } from '../types/nodes';
import { createNodeType } from '../components/nodes';

export const nodeFactory = {
  createNodeType: (config: NodeTypeConfig) => {
    return createNodeType(config);
  },

  getInitialNodeData: (nodeId: string, type: string): NodeData => {
    const defaultData: Record<string, NodeData> = {
      input: {
        id: nodeId,
        nodeType: 'input',
        inputName: '',
        inputType: 'Text',
      },
      output: {
        id: nodeId,
        nodeType: 'output',
        outputName: '',
        outputType: 'Text',
      },
      llm: {
        id: nodeId,
        nodeType: 'llm',
        model: 'gpt-4',
        temperature: 0.7,
      },
      text: {
        id: nodeId,
        nodeType: 'text',
        text: '{{input}}',
      },
      math: {
        id: nodeId,
        nodeType: 'math',
        operation: 'add',
      },
      conditional: {
        id: nodeId,
        nodeType: 'conditional',
        condition: 'equals',
        value: '',
      },
    };

    return defaultData[type] || { id: nodeId, nodeType: type as any };
  },
};

// Export all node configurations
export const nodeConfigs: Record<string, NodeTypeConfig> = {
  input: {
    title: 'Input',
    defaultData: { inputName: '', inputType: 'Text' },
    getHandles: (id: string) => [
      {
        id: `${id}-value`,
        type: 'source',
        position: 'right',
      },
    ],
    renderContent: ({ data, onChange }) => (
      <div className="space-y-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            value={data.inputName || ''}
            onChange={(e) => onChange('inputName', e.target.value)}
            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Type
          </label>
          <select
            value={data.inputType || 'Text'}
            onChange={(e) => onChange('inputType', e.target.value)}
            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
            <option value="Number">Number</option>
          </select>
        </div>
      </div>
    ),
  },
  
  // Other node configurations...
};