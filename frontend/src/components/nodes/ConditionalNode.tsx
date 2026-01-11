import React from 'react';
import { NodeProps } from 'reactflow';
import { BaseNode } from './BaseNode';
import { NodeData } from '../../types/nodes';
import { usePipelineStore } from '../../store/pipelineStore';

export const ConditionalNode: React.FC<NodeProps<NodeData>> = (props) => {
  const { id, data, selected } = props;
  const updateNodeField = usePipelineStore((state) => state.updateNodeField);

  const handleConditionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateNodeField(id, 'condition', e.target.value);
  };

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeField(id, 'value', e.target.value);
  };

  const currentCondition = data.condition || 'equals';
  const currentValue = data.value || '';

  return (
    <BaseNode
      {...props}
      title="Condition"
      className={`transition-all duration-200 ${
        selected ? 'ring-2 ring-cyan-500 ring-offset-2' : ''
      }`}
      handles={[
        {
          id: `${id}-input`,
          type: 'target',
          position: 'left',
          style: { top: '25%' },
          className: 'w-3 h-3 bg-cyan-500 border-2 border-white',
        },
        {
          id: `${id}-true`,
          type: 'source',
          position: 'right',
          style: { top: '25%' },
          className: 'w-3 h-3 bg-emerald-500 border-2 border-white',
        },
        {
          id: `${id}-false`,
          type: 'source',
          position: 'right',
          style: { top: '75%' },
          className: 'w-3 h-3 bg-rose-500 border-2 border-white',
        },
      ]}
    >
      <div className="space-y-3">
        <div className="node-field">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Condition
          </label>
          <select
            value={currentCondition}
            onChange={handleConditionChange}
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md 
                     focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500
                     transition-all duration-200 hover:border-gray-400
                     bg-white cursor-pointer"
          >
            <option value="equals">Equals</option>
            <option value="greater">Greater than</option>
            <option value="less">Less than</option>
            <option value="contains">Contains</option>
            <option value="startsWith">Starts with</option>
            <option value="endsWith">Ends with</option>
            <option value="regex">Matches regex</option>
          </select>
        </div>
        <div className="node-field">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Compare Value
          </label>
          <input
            type="text"
            value={currentValue}
            onChange={handleValueChange}
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md 
                     focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500
                     transition-all duration-200 hover:border-gray-400"
            placeholder="Value to compare against"
          />
        </div>
      </div>
    </BaseNode>
  );
};