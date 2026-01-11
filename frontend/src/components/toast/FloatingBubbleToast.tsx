import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface BubbleToastProps {
  result: {
    num_nodes: number;
    num_edges: number;
    is_dag: boolean;
  } | null;
  isVisible: boolean;
  onClose: () => void;
}

export const FloatingBubbleToast: React.FC<BubbleToastProps> = ({
  result,
  isVisible,
  onClose,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (!isVisible || !result) return;

    const timer = setTimeout(() => {
      handleClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [isVisible, result]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      onClose();
      setIsExpanded(false);
      setIsExiting(false);
    }, 300);
  };

  if (!isVisible || !result) return null;

  return createPortal(
    <div className="fixed bottom-4 right-4 z-50">
      {/* Collapsed bubble */}
      <button
        className={`transform transition-all duration-300 cursor-pointer ${
          isExiting ? "opacity-0 scale-90" : "opacity-100 scale-100"
        } ${isExpanded ? "hidden" : "block"}`}
        onClick={() => setIsExpanded(true)}
      >
        <div
          className={`w-12 h-12 rounded-full shadow-lg flex items-center justify-center
          ${
            result.is_dag
              ? "bg-gradient-to-br from-emerald-400 to-green-500"
              : "bg-gradient-to-br from-amber-400 to-orange-500"
          }`}
        >
          <span className="text-white font-bold text-lg">
            {result.num_nodes}
          </span>
        </div>
        <div
          className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full border-2 border-white 
                       flex items-center justify-center"
        >
          <span className="text-xs text-white font-bold">
            {result.num_edges}
          </span>
        </div>
      </button>

      {/* Expanded card */}
    </div>,
    document.body
  );
};
