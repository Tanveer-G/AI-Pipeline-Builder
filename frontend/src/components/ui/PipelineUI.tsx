import React, { useRef, useCallback, useState, useMemo } from "react";
import ReactFlow, {
  Controls,
  Background,
  MiniMap,
  ReactFlowInstance,
  ConnectionMode,
  Panel,
  ConnectionLineType,
  BackgroundVariant,
  MarkerType,
  XYPosition,
} from "reactflow";
import "reactflow/dist/style.css";
import PipelineStats from "./PipelineStats";
import DragDropOverlay from "./DragDropOverlay";
import { usePipelineStore, pipelineSelector } from "../../store/pipelineStore";
import { nodeTypes } from "../../components/nodes";
import {
  getNodeColor,
  getNodeInitialData,
  isValidNodeType,
  parseDropData,
} from "../../utils/node";
import { GRID_SIZE, PRO_OPTIONS } from "../../constants/node";
import { PipelineNode } from "../../types/reactflow";

const PipelineUI: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] =
    useState<ReactFlowInstance | null>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
  } = usePipelineStore(pipelineSelector);

  const currentNodeTypes = useMemo(
    () => ({
      ...nodeTypes,
      customInput: nodeTypes.input,
      customOutput: nodeTypes.output,
    }),
    []
  );

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      setIsDraggingOver(false);

      if (!reactFlowWrapper.current || !reactFlowInstance) {
        return;
      }

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const rawData =
        event.dataTransfer.getData("application/reactflow") ||
        event.dataTransfer.getData("text/plain");

      if (!rawData) return;

      const dropData = parseDropData(rawData);
      if (!dropData?.nodeType) return;

      const { nodeType } = dropData;

      if (!isValidNodeType(nodeType, Object.keys(currentNodeTypes))) {
        return;
      }

      const position: XYPosition = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const nodeId = getNodeID(nodeType);

      const newNode: PipelineNode = {
        id: nodeId,
        type: nodeType,
        position,
        data: getNodeInitialData(nodeId, nodeType),
      };

      addNode(newNode);
    },
    [reactFlowInstance, getNodeID, addNode, currentNodeTypes]
  );

  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    setIsDraggingOver(true);
  }, []);

  const handleDragEnter = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setIsDraggingOver(true);
  }, []);

  const handleDragLeave = useCallback((event: React.DragEvent) => {
    // Use global Node (DOM Node) instead of React Flow's Node
    const relatedTarget = event.relatedTarget as globalThis.Node | null;
    if (!reactFlowWrapper.current?.contains(relatedTarget)) {
      setIsDraggingOver(false);
    }
  }, []);

  return (
    <div className="relative w-full h-[70vh]">
      <div
        ref={reactFlowWrapper}
        className={`w-full h-full border-2 rounded-lg transition-all duration-200 ${
          isDraggingOver
            ? "border-blue-400 bg-blue-50/30 border-dashed"
            : "border-gray-200"
        }`}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <DragDropOverlay isVisible={isDraggingOver} />

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          nodeTypes={currentNodeTypes}
          proOptions={PRO_OPTIONS}
          snapGrid={[GRID_SIZE, GRID_SIZE]}
          connectionLineType={ConnectionLineType.SmoothStep}
          connectionMode={ConnectionMode.Loose}
          fitView
          deleteKeyCode={["Delete", "Backspace"]}
          className="rounded-lg"
          defaultEdgeOptions={{
            type: "smoothstep",
            animated: true,
            style: { strokeWidth: 2, stroke: "#6b7280" },
            markerEnd: { type: MarkerType.ArrowClosed, width: 20, height: 20 },
          }}
        >
          <Background
            color="#cbd5e1"
            gap={GRID_SIZE}
            variant={BackgroundVariant.Cross}
            className="opacity-50"
          />
          <Controls
            className="bg-white rounded-lg shadow-lg border border-gray-200"
            position="top-right"
          />
          <MiniMap
            className="bg-white rounded-lg shadow-lg border border-gray-200"
            nodeStrokeWidth={3}
            nodeColor={getNodeColor}
            position="bottom-right"
          />

          <Panel position="top-left" className="space-y-2">
            <PipelineStats nodes={nodes} edges={edges} />
          </Panel>
        </ReactFlow>
      </div>
    </div>
  );
};

export default PipelineUI;
