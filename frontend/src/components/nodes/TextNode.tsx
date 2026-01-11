import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NodeProps } from "reactflow";
import { BaseNode } from "./BaseNode";
import { NodeData } from "../../types/nodes";
import { usePipelineStore } from "../../store/pipelineStore";
import { extractVariables } from "../../utils/variableParser";
import { useAutoResize } from "../../hooks/useAutoResize"; // path as appropriate

export const TextNode: React.FC<NodeProps<NodeData>> = (props) => {
  const { id, data, selected } = props;
  const updateNodeField = usePipelineStore((s) => s.updateNodeField);
  const taRef = useRef<HTMLTextAreaElement | null>(null);

  // CONFIG
  const NODE_WIDTH = 250;
  const MIN_TEXTAREA_HEIGHT = 60;
  const NODE_PADDING_FOR_EXTRAS = 36;

  // local state for typing
  const [localText, setLocalText] = useState<string>(data?.text ?? "");
  const [nodeSize, setNodeSize] = useState({
    width: NODE_WIDTH,
    minHeight: MIN_TEXTAREA_HEIGHT + NODE_PADDING_FOR_EXTRAS,
  });

  // auto-resize hook
  const { minNodeHeight, measure } = useAutoResize(taRef, {
    minHeight: MIN_TEXTAREA_HEIGHT,
    padding: NODE_PADDING_FOR_EXTRAS,
  });

  // variables for handles
  const variables = extractVariables(localText || "{{input}}");

  // sync incoming prop -> local text (only when changed externally)
  useEffect(() => {
    const incoming = data?.text ?? "";
    if (incoming !== localText) {
      setLocalText(incoming);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.text]);

  // measure on mount using layout effect to avoid flicker
  useLayoutEffect(() => {
    measure();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // whenever the hook reports a new min height, update node size
  useEffect(() => {
    setNodeSize((prev) =>
      prev.minHeight === minNodeHeight ? prev : { ...prev, minHeight: minNodeHeight }
    );
  }, [minNodeHeight]);

  // measure whenever localText changes (keeps shrink+grow behavior)
  useEffect(() => {
    measure();
  }, [localText, measure]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setLocalText(e.target.value);
    // measure immediately for an instant feel (hook_mutation already handles style)
    measure();
    updateNodeField(id, "inputName", e.target.value);
    updateNodeField(id, "value", e.target.value);
  };

  const handleBlur = () => {
    if ((data?.text ?? "") !== localText) {
      updateNodeField(id, "text", localText);
    }
  };

  const handles = [
    ...variables.map((variable, index) => ({
      id: `${id}-${variable}`,
      type: "target" as const,
      position: "left" as const,
      style: { top: `${((index + 1) * 100) / (variables.length + 1)}%` },
      className: "w-3 h-3 bg-amber-500 border-2 border-white",
    })),
    {
      id: `${id}-output`,
      type: "source" as const,
      position: "right" as const,
      className: "w-3 h-3 bg-amber-500 border-2 border-white",
    },
  ];

  return (
    <BaseNode
      {...props}
      title="Text"
      style={{
        width: nodeSize.width,
        height: "auto",
        minHeight: nodeSize.minHeight,
      }}
      className={`transition-all duration-150 ${
        selected ? "ring-2 ring-amber-500 ring-offset-2" : ""
      }`}
      handles={handles}
    >
      <div className="space-y-2" style={{ minHeight: nodeSize.minHeight }}>
        {variables.length > 0 && (
          <div className="text-xs px-2 py-1 bg-amber-50 text-amber-800 rounded border border-amber-200">
            Variables: {variables.join(", ")}
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Content
          </label>

          <textarea
            ref={taRef}
            value={localText}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Enter text with {{variables}}..."
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md
                       focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                       transition-all duration-150 hover:border-gray-400 resize-none font-mono bg-gray-50"
            style={{
              width: "100%",
              overflow: "hidden",
              minHeight: `${MIN_TEXTAREA_HEIGHT}px`,
              boxSizing: "border-box",
            }}
            aria-label="Node text content"
          />
        </div>

        <div className="text-xs text-gray-500 italic">
          Use {"{{variable}}"} to create input handles
        </div>
      </div>
    </BaseNode>
  );
};
