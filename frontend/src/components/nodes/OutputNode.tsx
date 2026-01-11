// import React from 'react';
// import { NodeProps } from 'reactflow';
// import { BaseNode } from './BaseNode';
// import { NodeData } from '../../types/nodes';
// import { usePipelineStore } from '../../store/pipelineStore';

// export const OutputNode: React.FC<NodeProps<NodeData>> = (props) => {
//   const { id, data, selected } = props;
//   const updateNodeField = usePipelineStore((state) => state.updateNodeField);

//   const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     updateNodeField(id, 'outputName', e.target.value);
//   };

//   const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     updateNodeField(id, 'outputType', e.target.value);
//   };

//   const currentName = data.outputName || id.replace('customOutput-', 'output_');
//   const currentType = data.outputType || 'Text';

//   return (
//     <BaseNode
//       {...props}
//       title="Output"
//       style={{ width: 'auto', height: 'auto' }}

//       className={`transition-all duration-200 ${
//         selected ? 'ring-2 ring-green-500 ring-offset-2' : ''
//       }`}
//       handles={[
//         {
//           id: `${id}-value`,
//           type: 'target',
//           position: 'left',
//           className: 'w-3 h-3 bg-green-500 border-2 border-white',
//         },
//       ]}
//     >
//       <div className="space-y-3">
//         <div className="node-field">
//           <label className="block text-xs font-medium text-gray-700 mb-1">
//             Name
//           </label>
//           <input
//             type="text"
//             value={currentName}
//             onChange={handleNameChange}
//             className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md 
//                      focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500
//                      transition-all duration-200 hover:border-gray-400"
//             placeholder="Enter output name"
//           />
//         </div>
//         <div className="node-field">
//           <label className="block text-xs font-medium text-gray-700 mb-1">
//             Type
//           </label>
//           <select
//             value={currentType}
//             onChange={handleTypeChange}
//             className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md 
//                      focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500
//                      transition-all duration-200 hover:border-gray-400
//                      bg-white cursor-pointer"
//           >
//             <option value="Text">Text</option>
//             <option value="Image">Image</option>
//             <option value="JSON">JSON</option>
//             <option value="File">File</option>
//           </select>
//         </div>
//       </div>
//     </BaseNode>
//   );
// };

// OutputNode.tsx
import React, { useMemo } from 'react';
import { NodeProps } from 'reactflow';
import { BaseNode } from './BaseNode';
import { NodeData } from '../../types/nodes';
import { usePipelineStore } from '../../store/pipelineStore';

export const OutputNode: React.FC<NodeProps<NodeData>> = (props) => {
  const { id, data, selected } = props;

  // get helper from store
  const incomingValues = usePipelineStore(
  (state) => state.getIncomingSourceValues(id)
);
  console.log("🚀 ~ OutputNode ~ incomingValues:", incomingValues)



  return (
    <BaseNode
      {...props}
      title="Output"
      style={{ width: 'auto', height: 'auto' }}
      className={`transition-all duration-200 ${selected ? 'ring-2 ring-green-500 ring-offset-2' : ''}`}
      handles={[
        {
          id: `${id}-value`,
          type: 'target',
          position: 'left',
          className: 'w-3 h-3 bg-green-500 border-2 border-white',
        },
      ]}
    >
      <div className="space-y-3">
        {/* ... your existing Name/Type inputs ... */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Connected values</label>

          <div className="text-xs bg-gray-50 p-2 rounded border">
  {incomingValues.length === 0 && 'No input connected'}

  {incomingValues.map((input, i) => (
    <div key={i}>
      <strong>{input.sourceNodeId}</strong>: {String(input?.value)}
    </div>
  ))}
</div>
        </div>
      </div>
    </BaseNode>
  );
};
