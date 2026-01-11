import React from "react";
import { NodeType } from "../../types/nodes";

interface DraggableNodeProps {
  type: NodeType;
  label: string;
  icon?: React.ReactNode;
  description?: string;
}

export const DraggableNode: React.FC<DraggableNodeProps> = ({
  type,
  label,
  icon,
  description,
}) => {
  const onDragStart = (
    event: React.DragEvent<HTMLDivElement>,
    nodeType: NodeType
  ) => {
    const appData = { nodeType };
    event.currentTarget.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  const onDragEnd = (event: React.DragEvent<HTMLDivElement>) => {
    event.currentTarget.style.cursor = "grab";
  };

const getNodeColor = (nodeType: NodeType): string => {
    const colors: Record<NodeType, string> = {
      input: "bg-emerald-100 border-emerald-300",
      output: "bg-blue-100 border-blue-300",
      llm: "bg-purple-100 border-purple-300",
      text: "bg-amber-100 border-amber-300",
      math: "bg-rose-100 border-rose-300",
      conditional: "bg-cyan-100 border-cyan-300",
      customInput: "bg-emerald-100 border-emerald-300",
      customOutput: "bg-blue-100 border-blue-300",
    };
    return colors[nodeType] || "bg-gray-100 border-gray-300";
  };

  return (
    <div
      className={`${getNodeColor(
        type
      )} rounded-lg border-2 p-4 transition-all hover:scale-105 active:scale-95`}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={onDragEnd}
      style={{
        cursor: "grab",
        minWidth: "120px",
        userSelect: "none",
      }}
      draggable
      title={description}
    >
      <div className="flex flex-col items-center text-center">
        {icon && <div className="mb-2">{icon}</div>}
        <span className="font-semibold text-gray-800 text-sm">{label}</span>
        {description && (
          <span className="text-xs text-gray-600 mt-1">{description}</span>
        )}
      </div>
    </div>
  );
};
