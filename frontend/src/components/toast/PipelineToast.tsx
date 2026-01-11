// src/components/toast/PipelineToast.tsx
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface PipelineResult {
  num_nodes: number;
  num_edges: number;
  is_dag: boolean;
  message?: string;
  node_types?: Record<string, number>;
}

interface ToastProps {
  result: PipelineResult | null;
  isVisible: boolean;
  onClose: () => void;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  autoClose?: number | false;
}

export const PipelineToast: React.FC<ToastProps> = ({
  result,
  isVisible,
  onClose,
  position = 'bottom-right',
  autoClose = 5000,
}) => {
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(100);

  // Position classes
  const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
  };

  // Auto-close functionality
  useEffect(() => {
    if (!isVisible || !autoClose || !result) return;

    const totalTime = autoClose;
    const intervalTime = 50; // Update every 50ms for smooth progress
    const decrement = (100 / (totalTime / intervalTime));

    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev - decrement;
        if (newProgress <= 0) {
          handleClose();
          return 0;
        }
        return newProgress;
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, [isVisible, autoClose, result]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      onClose();
      setIsExiting(false);
      setProgress(100);
    }, 300);
  };

  if (!isVisible || !result) return null;

  const statusColor = result.is_dag
    ? 'bg-gradient-to-r from-emerald-500 to-green-500'
    : 'bg-gradient-to-r from-amber-500 to-orange-500';

  const statusIcon = result.is_dag ? (
    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ) : (
    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
    </svg>
  );

  return createPortal(
    <div
      className={`fixed ${positionClasses[position]} z-50 transition-all duration-300 ${
        isExiting ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
      }`}
    >
      <div className="bg-white rounded-xl shadow-2xl border border-gray-200 min-w-[320px] max-w-md overflow-hidden">
        {/* Progress bar for auto-close */}
        {autoClose && (
          <div className="h-1 bg-gray-100 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-400 to-blue-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        <div className="p-4">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-full ${statusColor} flex items-center justify-center`}>
                {statusIcon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">
                  Pipeline Analysis
                </h3>
                <p className="text-xs text-gray-500">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded-lg"
              aria-label="Close"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="bg-blue-50 rounded-lg p-3 text-center border border-blue-100">
              <div className="text-xl font-bold text-blue-600">{result.num_nodes}</div>
              <div className="text-xs text-blue-800 font-medium">Nodes</div>
            </div>
            
            <div className="bg-purple-50 rounded-lg p-3 text-center border border-purple-100">
              <div className="text-xl font-bold text-purple-600">{result.num_edges}</div>
              <div className="text-xs text-purple-800 font-medium">Edges</div>
            </div>
            
            <div className={`rounded-lg p-3 text-center border ${
              result.is_dag ? 'bg-emerald-50 border-emerald-100' : 'bg-amber-50 border-amber-100'
            }`}>
              <div className={`text-xl font-bold ${
                result.is_dag ? 'text-emerald-600' : 'text-amber-600'
              }`}>
                {result.is_dag ? '✓' : '✗'}
              </div>
              <div className={`text-xs font-medium ${
                result.is_dag ? 'text-emerald-800' : 'text-amber-800'
              }`}>
                {result.is_dag ? 'Valid' : 'Cycles'}
              </div>
            </div>
          </div>

          {/* Status Message */}
          <div className={`rounded-lg p-3 mb-3 ${
            result.is_dag 
              ? 'bg-emerald-50 border border-emerald-200' 
              : 'bg-amber-50 border border-amber-200'
          }`}>
            <p className={`text-sm font-medium ${
              result.is_dag ? 'text-emerald-800' : 'text-amber-800'
            }`}>
              {result.message || (result.is_dag 
                ? 'Your pipeline is ready to run!' 
                : 'Found cycles in the workflow')}
            </p>
          </div>

          {/* Node Types (if available) */}
          {result.node_types && Object.keys(result.node_types).length > 0 && (
            <div className="mb-3">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                <span>Node Types</span>
                <span>Count</span>
              </div>
              <div className="space-y-1">
                {Object.entries(result.node_types).map(([type, count]) => (
                  <div key={type} className="flex items-center justify-between text-sm">
                    <div className="flex items-center">
                      <div className={`w-2 h-2 rounded-full mr-2 ${
                        type.includes('input') ? 'bg-emerald-500' :
                        type.includes('output') ? 'bg-blue-500' :
                        type === 'llm' ? 'bg-purple-500' :
                        type === 'text' ? 'bg-amber-500' :
                        type === 'math' ? 'bg-rose-500' :
                        type === 'conditional' ? 'bg-cyan-500' :
                        'bg-gray-400'
                      }`} />
                      <span className="text-gray-700 capitalize">
                        {type.replace('custom', '').replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                    </div>
                    <span className="font-semibold text-gray-900">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex space-x-2 pt-2 border-t border-gray-100">
            <button
              onClick={handleClose}
              className="flex-1 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Dismiss
            </button>
            <button
              onClick={() => {
                console.log('Show details:', result);
                // You could open a detailed modal here if needed
              }}
              className="flex-1 py-2 text-sm font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Details
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};