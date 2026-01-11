import React, { useState } from "react";
import { Handle, Position, NodeProps } from "reactflow";
import { NodeData, NodeHandle } from "../../types/nodes";
import { usePipelineStore } from "../../store/pipelineStore";
import type { NodeType } from "../../types/nodes";

interface BaseNodeComponentProps extends NodeProps<NodeData> {
  title: string;
  children: React.ReactNode;
  handles?: NodeHandle[];
  className?: string;
  style?: React.CSSProperties;
}

const RemoveIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const getNodeColorClasses = (
  nodeType: NodeType
): { bg: string; border: string; text: string } => {
  const colors: Record<NodeType, { bg: string; border: string; text: string }> =
    {
      input: {
        bg: "bg-emerald-100",
        border: "border-emerald-300",
        text: "text-emerald-800",
      },
      output: {
        bg: "bg-blue-100",
        border: "border-blue-300",
        text: "text-blue-800",
      },
      llm: {
        bg: "bg-purple-100",
        border: "border-purple-300",
        text: "text-purple-800",
      },
      text: {
        bg: "bg-amber-100",
        border: "border-amber-300",
        text: "text-amber-800",
      },
      math: {
        bg: "bg-rose-100",
        border: "border-rose-300",
        text: "text-rose-800",
      },
      conditional: {
        bg: "bg-cyan-100",
        border: "border-cyan-300",
        text: "text-cyan-800",
      },
      customInput: {
        bg: "bg-emerald-100",
        border: "border-emerald-300",
        text: "text-emerald-800",
      },
      customOutput: {
        bg: "bg-blue-100",
        border: "border-blue-300",
        text: "text-blue-800",
      },
    };

  return (
    colors[nodeType] || {
      bg: "bg-gray-100",
      border: "border-gray-300",
      text: "text-gray-800",
    }
  );
};

const getNodeBorderColor = (nodeType: NodeType): string => {
  const colors: Record<NodeType, string> = {
    input: "#10b981",
    output: "#3b82f6",
    llm: "#8b5cf6",
    text: "#f59e0b",
    math: "#f43f5e",
    conditional: "#06b6d4",
    customInput: "#10b981",
    customOutput: "#3b82f6",
  };
  return colors[nodeType] || "#cbd5e1";
};

export const BaseNode: React.FC<BaseNodeComponentProps> = ({
  id,
  data,
  title,
  children,
  handles = [],
  className = "",
  style = {},
  selected,
}) => {
  const { removeNode, removeEdgesByHandle } = usePipelineStore();
  const [showConfirm, setShowConfirm] = useState(false);

  const nodeType = data.nodeType || "text";
  const nodeColors = getNodeColorClasses(nodeType);
  const borderColor = getNodeBorderColor(nodeType);

  const getPosition = (position: string): Position => {
    const map: Record<string, Position> = {
      left: Position.Left,
      right: Position.Right,
      top: Position.Top,
      bottom: Position.Bottom,
    };
    return map[position] || Position.Left;
  };

  const getHandleType = (type: "source" | "target") => {
    return type === "source" ? "source" : "target";
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    removeNode(id);
  };

  const handleStyles = {
    source: {
      backgroundColor: borderColor,
      border: "2px solid white",
      boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
    },
    target: {
      backgroundColor: borderColor,
      border: "2px solid white",
      boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
    },
  };

  return (
    <div
      className={`
        relative
        bg-white
        rounded-lg
        transition-all
        duration-200
        group
        hover:shadow-lg
        min-w-[200px]
        min-h-[100px]
        ${className}
      `}
      style={{
        border: `2px solid ${selected ? "#3b82f6" : borderColor}`,
        boxShadow: selected
          ? "0 0 0 3px rgba(59, 130, 246, 0.1), 0 4px 6px -1px rgba(0, 0, 0, 0.1)"
          : "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        ...style,
      }}
    >
      {/* Node header */}
      <div
        className={`
          flex
          items-center
          justify-between
          px-4
          py-3
          border-b
          ${nodeColors.bg}
          ${nodeColors.border}
          rounded-tl-lg
          rounded-tr-lg
        `}
      >
        <div className="flex items-center space-x-2 min-w-0">
          <h3
            className={`
              text-sm
              font-semibold
              truncate
              select-none
              ${nodeColors.text}
            `}
            title={id}
          >
            {title}
          </h3>
          <span
            className={`
              text-xs
              font-mono
              px-2
              py-1
              rounded
              hidden
              group-hover:block
              truncate
              max-w-[80px]
              bg-white
              ${nodeColors.text}
            `}
          >
            {id}
          </span>
        </div>

        <div className="flex items-center space-x-1">
          {/* Remove button with confirmation */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowConfirm(true);
              }}
              className="
                p-1
                rounded-md
                text-gray-400
                hover:text-red-600
                hover:bg-red-50
                transition-colors
                focus:outline-none
                focus:ring-2
                focus:ring-red-500
              "
              aria-label="Remove node"
            >
              <RemoveIcon className="w-4 h-4" />
            </button>

            {/* Confirmation overlay */}
            {showConfirm && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowConfirm(false);
                  }}
                />
                <div
                  className="
                    absolute
                    right-0
                    top-8
                    z-50
                    w-48
                    bg-white
                    rounded-lg
                    shadow-xl
                    border
                    border-gray-200
                    p-3
                  "
                >
                  <p className="text-sm text-gray-700 mb-3">
                    Remove this node?
                  </p>
                  <div className="flex space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowConfirm(false);
                      }}
                      className="
                        flex-1
                        px-3
                        py-1.5
                        text-sm
                        text-gray-700
                        bg-gray-100
                        hover:bg-gray-200
                        rounded-md
                        transition-colors
                        focus:outline-none
                        focus:ring-2
                        focus:ring-gray-500
                      "
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleRemove}
                      className="
                        flex-1
                        px-3
                        py-1.5
                        text-sm
                        text-white
                        bg-red-600
                        hover:bg-red-700
                        rounded-md
                        transition-colors
                        focus:outline-none
                        focus:ring-2
                        focus:ring-red-500
                      "
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Node content */}
      <div className="p-4">{children}</div>

      {/* Connection handles */}
      {handles.map((handle) => (
        <Handle
          key={handle.id}
          type={getHandleType(handle.type)}
          position={getPosition(handle.position)}
          id={handle.id}
          style={{
            width: 12,
            height: 12,
            ...handleStyles[handle.type],
            ...handle.style,
          }}
          className={`
      transition-all
      duration-200
      hover:scale-125
      ${handle.className || ""}
    `}
          // Use double-click to remove connections attached to this handle.
          onDoubleClick={(e: React.MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();
            removeEdgesByHandle(id, handle.id);
          }}
        />
      ))}

      {/* Selected indicator overlay */}
      {selected && (
        <div
          className="
            absolute
            inset-0
            pointer-events-none
            rounded-lg
            border-2
            border-blue-400
            animate-pulse
          "
        />
      )}
    </div>
  );
};
