import React from "react";
import { NodeProps } from "reactflow";
import { BaseNode } from "./BaseNode";
import { NodeData } from "../../types/nodes";
import { usePipelineStore } from "../../store/pipelineStore";

export const LLMNode: React.FC<NodeProps<NodeData>> = (props) => {
  const { id, data, selected } = props;
  const updateNodeField = usePipelineStore((state) => state.updateNodeField);

  const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateNodeField(id, "model", e.target.value);
  };

  const currentModel = data.model ?? "gpt-4";

  return (
    <BaseNode
      {...props}
      title="LLM"
      className={`transition-all duration-200 ${
        selected ? "ring-2 ring-purple-500 ring-offset-2" : ""
      }`}
      handles={[
        {
          id: `${id}-system`,
          type: "target",
          position: "left",
          style: { top: "30%" },
          className: "w-3 h-3 bg-purple-500 border-2 border-white",
        },
        {
          id: `${id}-prompt`,
          type: "target",
          position: "left",
          style: { top: "70%" },
          className: "w-3 h-3 bg-purple-500 border-2 border-white",
        },
        {
          id: `${id}-response`,
          type: "source",
          position: "right",
          style: { top: "50%" },
          className: "w-3 h-3 bg-purple-500 border-2 border-white",
        },
      ]}
    >
      <div className="space-y-3">
        <div className="node-field">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Model
          </label>
          <select
            value={currentModel}
            onChange={handleModelChange}
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md 
                     focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                     transition-all duration-200 hover:border-gray-400
                     bg-white cursor-pointer"
          >
            <option value="gpt-4">GPT-4</option>
            <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
            <option value="claude-3">Claude 3</option>
            <option value="llama-3">Llama 3</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
};
