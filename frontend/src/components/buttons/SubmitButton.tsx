import React, { useState } from "react";
import { usePipelineStore } from "../../store/pipelineStore";
import { PipelineToast } from "../toast/PipelineToast";

const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "http://localhost:8000";

interface BackendResponse {
  num_nodes: number;
  num_edges: number;
  is_dag: boolean;
  message?: string;
  node_types?: Record<string, number>;
}

interface SubmitButtonProps {
  onSuccess?: (result: BackendResponse) => void;
  onError?: (error: string | null) => void;
  onLoading?: (isLoading: boolean) => void;
  className?: string;
}

export const SubmitButton: React.FC<SubmitButtonProps> = ({
  onSuccess,
  onError,
  onLoading,
  className = "",
}) => {
  const { nodes, getPipelineData } = usePipelineStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [result, setResult] = useState<BackendResponse | null>(null);

  const handleSubmit = async () => {
    if (nodes.length === 0) {
      onError?.("Pipeline is empty. Add some nodes first.");
      return;
    }

    setIsSubmitting(true);
    onLoading?.(true);
    onError?.(null);

    try {
      const pipelineData = getPipelineData();

      // Send to backend
      const response = await fetch(`${API_BASE_URL}/pipelines/parse`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(pipelineData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: BackendResponse = await response.json();
      setResult(data);
      setShowToast(true);
      onSuccess?.(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to submit pipeline";
      console.error("Error submitting pipeline:", errorMessage);
      onError?.(errorMessage);
    } finally {
      setIsSubmitting(false);
      onLoading?.(false);
    }
  };

  const canSubmit = nodes.length > 0;

  return (
    <>
      <button
        onClick={handleSubmit}
        disabled={!canSubmit || isSubmitting}
        className={`
          px-8 py-3 rounded-lg font-medium text-white transition-all duration-200
          transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
          shadow-lg hover:shadow-xl disabled:shadow-none
          ${
            !canSubmit
              ? "bg-gray-400"
              : isSubmitting
              ? "bg-blue-400"
              : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
          }
          ${className}
        `}
      >
        {isSubmitting ? (
          <span className="flex items-center">
            <ProcessingIcon />
            Validating...
          </span>
        ) : (
          "Validate Pipeline"
        )}
      </button>

      {/* Toast Notification */}
      {result && (
        <PipelineToast
          result={result}
          isVisible={showToast}
          onClose={() => setShowToast(false)}
          position="bottom-right"
          autoClose={5000}
        />
      )}
    </>
  );
};

export default function ProcessingIcon() {
  return (
    <svg
      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>
  );
}
