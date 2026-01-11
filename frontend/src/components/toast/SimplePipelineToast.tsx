// src/components/toast/SimplePipelineToast.tsx
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface SimpleToastProps {
  result: {
    num_nodes: number;
    num_edges: number;
    is_dag: boolean;
  } | null;
  isVisible: boolean;
  onClose: () => void;
}

export const SimplePipelineToast: React.FC<SimpleToastProps> = ({
  result,
  isVisible,
  onClose,
}) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (!isVisible || !result) return;

    const timer = setTimeout(() => {
      handleClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [isVisible, result]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      onClose();
      setIsExiting(false);
    }, 300);
  };

  if (!isVisible || !result) return null;

  return createPortal(
    <div className="fixed bottom-4 right-4 z-50">
      <div
        className={`bg-white rounded-lg shadow-xl border border-gray-200 transform transition-all duration-300 ${
          isExiting ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
        }`}
        style={{ minWidth: '280px' }}
      >
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                result.is_dag ? 'bg-emerald-500' : 'bg-amber-500'
              }`}>
                <span className="text-white font-bold">
                  {result.is_dag ? '✓' : '⚠'}
                </span>
              </div>
              <span className="font-semibold text-gray-900">
                Pipeline Analysis
              </span>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
          
          <div className="flex items-center justify-between text-sm mb-2">
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-lg font-bold text-blue-600">{result.num_nodes}</div>
                <div className="text-xs text-gray-500">Nodes</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-purple-600">{result.num_edges}</div>
                <div className="text-xs text-gray-500">Edges</div>
              </div>
            </div>
            
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${
              result.is_dag 
                ? 'bg-emerald-100 text-emerald-800' 
                : 'bg-amber-100 text-amber-800'
            }`}>
              {result.is_dag ? 'Valid DAG' : 'Has Cycles'}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};