import React, { useState, useRef, useEffect } from 'react';
import { usePipelineStore } from '../../store/pipelineStore';

interface ClearCanvasButtonProps {
  showConfirmation?: boolean;
  confirmText?: string;
  className?: string;
  variant?: 'default' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const ClearCanvasButton: React.FC<ClearCanvasButtonProps> = ({
  showConfirmation = true,
  confirmText = 'Are you sure you want to clear the canvas? All nodes and connections will be removed.',
  className = '',
  variant = 'danger',
  size = 'md',
}) => {
  const { clearPipeline, nodes, edges } = usePipelineStore();
  const [isConfirming, setIsConfirming] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [tooltipPosition, setTooltipPosition] = useState<'top' | 'bottom'>('top');

  // Check if tooltip would go off-screen and adjust position
  useEffect(() => {
    if (isConfirming && buttonRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();
      const spaceAbove = buttonRect.top;
      const spaceBelow = window.innerHeight - buttonRect.bottom;
      
      // If there's more space below, show tooltip below the button
      setTooltipPosition(spaceBelow > spaceAbove ? 'bottom' : 'top');
    }
  }, [isConfirming]);

  // Auto-reset confirmation after timeout
  useEffect(() => {
    if (isConfirming) {
      const timer = setTimeout(() => {
        setIsConfirming(false);
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [isConfirming]);

  const handleClear = () => {
    if (!showConfirmation) {
      clearCanvas();
      return;
    }

    if (!isConfirming) {
      setIsConfirming(true);
    } else {
      clearCanvas();
      setIsConfirming(false);
    }
  };

  const clearCanvas = () => {
    setIsAnimating(true);
    
    // Add a small delay for animation
    setTimeout(() => {
      clearPipeline();
      setIsAnimating(false);
      setIsConfirming(false);
    }, 200);
  };

  const isDisabled = nodes.length === 0 && edges.length === 0;

  // Size classes - Matching SubmitButton
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-8 py-3 text-base', // Changed to match SubmitButton
    lg: 'px-10 py-4 text-lg',
  };

  // Variant styles
  const variantStyles = {
    default: 'bg-gray-600 hover:bg-gray-700 text-white border border-gray-600',
    danger: 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 shadow-sm hover:shadow',
    outline: 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50',
  };

  const currentVariant = isConfirming 
    ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white border-0'
    : variantStyles[variant];

  const buttonText = isConfirming 
    ? 'Confirm Clear' 
    : 'Clear Canvas';

  const icon = isConfirming ? (
    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
    </svg>
  ) : (
    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        ref={buttonRef}
        onClick={handleClear}
        disabled={isDisabled || isAnimating}
        className={`
          inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200
          transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
          shadow-sm hover:shadow-md disabled:shadow-none
          ${currentVariant}
          ${sizeClasses[size]}
          ${isAnimating ? 'animate-pulse' : ''}
          min-h-[48px] /* Match SubmitButton height */
        `}
      >
        <div className="flex items-center whitespace-nowrap">
          {icon}
          <span className="font-medium">{buttonText}</span>
        </div>
      </button>

      {/* Tooltip for confirmation - Now positioned to not block button */}
      {isConfirming && (
        <div 
          className={`absolute ${
            tooltipPosition === 'top' 
              ? 'bottom-full mb-2' 
              : 'top-full mt-2'
          } left-1/2 transform -translate-x-1/2 w-72 bg-white p-4 rounded-lg shadow-xl border border-gray-200 z-50 pointer-events-auto`}
          style={{
            filter: 'drop-shadow(0 10px 8px rgba(0, 0, 0, 0.04)) drop-shadow(0 4px 3px rgba(0, 0, 0, 0.1))',
          }}
        >
          <div className="flex items-start">
            <svg className="w-5 h-5 text-amber-500 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <div className="flex-1">
              <p className="text-sm text-gray-700 font-medium">{confirmText}</p>
              <p className="text-xs text-gray-500 mt-1">Click the button again to confirm, or wait 5 seconds to cancel.</p>
              
              {/* Action buttons in tooltip */}
              <div className="flex space-x-2 mt-3">
                <button
                  onClick={() => {
                    clearCanvas();
                    setIsConfirming(false);
                  }}
                  className="flex-1 px-3 py-1.5 text-xs font-medium text-white bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 rounded-md transition-colors"
                >
                  Yes, Clear All
                </button>
                <button
                  onClick={() => setIsConfirming(false)}
                  className="flex-1 px-3 py-1.5 text-xs font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors border border-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
          
          {/* Arrow pointing to button */}
          <div 
            className={`absolute ${
              tooltipPosition === 'top'
                ? 'top-full left-1/2 transform -translate-x-1/2 -translate-y-1/2'
                : 'bottom-full left-1/2 transform -translate-x-1/2 translate-y-1/2'
            } w-4 h-4 bg-white border-r border-b border-gray-200 ${
              tooltipPosition === 'top' ? 'rotate-45' : '-rotate-45 border-t border-l border-r-0 border-b-0'
            }`} 
          />
        </div>
      )}
    </div>
  );
};