import React from 'react';
import { NodeProps } from 'reactflow';
import { BaseNode } from './BaseNode';
import { NodeData } from '../../types/nodes';
import { usePipelineStore } from '../../store/pipelineStore';


export const MathNode: React.FC<NodeProps<NodeData>> = (props) => {
  const { id, data, selected } = props;
  const updateNodeField = usePipelineStore((state) => state.updateNodeField);

  const handleOperationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateNodeField(id, 'operation', e.target.value);
  };

  const currentOp = data.operation || 'add';

  return (
    <BaseNode
      {...props}
      title="Math"
      className={`transition-all duration-200 ${
        selected ? 'ring-2 ring-rose-500 ring-offset-2' : ''
      }`}
      handles={[
        {
          id: `${id}-a`,
          type: 'target',
          position: 'left',
          style: { top: '30%' },
          className: 'w-3 h-3 bg-rose-500 border-2 border-white',
        },
        {
          id: `${id}-b`,
          type: 'target',
          position: 'left',
          style: { top: '70%' },
          className: 'w-3 h-3 bg-rose-500 border-2 border-white',
        },
        {
          id: `${id}-result`,
          type: 'source',
          position: 'right',
          style: { top: '50%' },
          className: 'w-3 h-3 bg-rose-500 border-2 border-white',
        },
      ]}
    >
      <div className="space-y-3">
        <div className="node-field">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Operation
          </label>
          <select
            value={currentOp}
            onChange={handleOperationChange}
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md 
                     focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500
                     transition-all duration-200 hover:border-gray-400
                     bg-white cursor-pointer"
          >
            <option value="add">Add (+)</option>
            <option value="subtract">Subtract (-)</option>
            <option value="multiply">Multiply (×)</option>
            <option value="divide">Divide (÷)</option>
            <option value="power">Power (^)</option>
            <option value="modulo">Modulo (%)</option>
          </select>
        </div>
        
        <div className="text-xs text-gray-600 p-2 bg-gray-50 rounded border border-gray-200">
          Computes: A {getOperationSymbol(currentOp)} B
        </div>
      </div>
    </BaseNode>
  );
};

function getOperationSymbol(op: string): string {
  const symbols: Record<string, string> = {
    add: '+',
    subtract: '-',
    multiply: '×',
    divide: '÷',
    power: '^',
    modulo: '%',
  };
  return symbols[op] || '+';
}

