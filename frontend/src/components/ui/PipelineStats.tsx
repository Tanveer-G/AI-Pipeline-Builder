import React from 'react';
import { PipelineNode, PipelineEdge } from '../../types/reactflow';

interface PipelineStatsProps {
  nodes: PipelineNode[];
  edges: PipelineEdge[];
}

const PipelineStats: React.FC<PipelineStatsProps> = ({ nodes, edges }) => {
  const connectedEdges = edges.filter(edge => edge.source && edge.target).length;

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-3 border border-gray-200">
      <h3 className="font-semibold text-gray-700 text-sm mb-2">
        Pipeline Stats
      </h3>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="text-gray-600">
          Nodes: <span className="font-semibold">{nodes.length}</span>
        </div>
        <div className="text-gray-600">
          Edges: <span className="font-semibold">{edges.length}</span>
        </div>
        <div className="text-gray-600">
          Connections: <span className="font-semibold">{connectedEdges}</span>
        </div>
      </div>
    </div>
  );
};

export default PipelineStats