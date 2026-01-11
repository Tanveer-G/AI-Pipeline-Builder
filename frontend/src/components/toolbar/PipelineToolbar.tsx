import { DraggableNode } from "../ui/DraggableNode";

export const NODE_TYPES = [
  { type: "input" as const, 
    label: "Input", 
    description: "Input data source" },
  {
    type: "output" as const,
    label: "Output",
    description: "Output destination",
  },
  { type: "llm" as const,
    label: "LLM",
    description: "Language model"},
  { type: "text" as const,
    label: "Text",
    description: "Text with variables" },
  {
    type: "math" as const,
    label: "Math",
    description: "Arithmetic operations",
  },
  {
    type: "conditional" as const,
    label: "Condition",
    description: "Conditional logic",
  },
];

function PipelineToolbar() {
  return (
    <div className="bg-gray-800 text-white p-4 rounded-t-lg">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Pipeline Nodes</h2>
        <p className="text-sm text-gray-300">
          Drag and drop nodes onto the canvas
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        {NODE_TYPES.map((node) => (
          <DraggableNode
            key={node.type}
            type={node.type}
            label={node.label}
            description={node.description}
          />
        ))}
      </div>
    </div>
  );
}

export default PipelineToolbar;
