import React from 'react';
import { NodeProps } from 'reactflow';
import { BaseNode } from './BaseNode';
import { NodeData } from '../../types/nodes';
import { usePipelineStore } from '../../store/pipelineStore';

export const InputNode: React.FC<NodeProps<NodeData>> = (props) => {
  const { id, data, selected } = props;
  const updateNodeField = usePipelineStore((state) => state.updateNodeField);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeField(id, 'inputName', e.target.value);
    updateNodeField(id, 'value', e.target.value);
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateNodeField(id, 'inputType', e.target.value);
  };

  const currentName = data.inputName ?? id.replace('customInput-', 'input_');
  const currentType = data.inputType ?? 'Text';

  return (
    <BaseNode
      {...props}
      title="Input"
      style={{ width: 'auto', height: 'auto' }}

      className={`transition-all duration-200 ${
        selected ? 'ring-2 ring-blue-500 ring-offset-2' : ''
      }`}
      handles={[
        {
          id: `${id}-value`,
          type: 'source',
          position: 'right',
          className: 'w-3 h-3 bg-blue-500 border-2 border-white',
        },
      ]}
    >
      <div className="space-y-3">
        <div className="node-field">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            value={currentName}
            onChange={handleNameChange}
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                     transition-all duration-200 hover:border-gray-400"
            placeholder="Enter input name"
          />
        </div>
        <div className="node-field">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Type
          </label>
          <select
            value={currentType}
            onChange={handleTypeChange}
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                     transition-all duration-200 hover:border-gray-400
                     bg-white cursor-pointer"
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
            <option value="Number">Number</option>
            <option value="Boolean">Boolean</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
};