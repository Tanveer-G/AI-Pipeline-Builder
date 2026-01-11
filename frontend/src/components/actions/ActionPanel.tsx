import { useState } from "react";
import { SubmitButton } from "../buttons/SubmitButton";
import { ClearCanvasButton } from "../buttons/ClearCanvasButton";
import { ErrorMessage } from "../feedback/ErrorMessage";

interface BackendResponse {
  num_nodes: number;
  num_edges: number;
  is_dag: boolean;
  message?: string;
  node_types?: Record<string, number>;
}

function ActionPanel() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSuccess = (result: BackendResponse) => {
    console.log("Validation successful:", result);
    setError(null);
  };

  const handleError = (errorMsg: string | null) => {
    setError(errorMsg);
  };

  const handleLoading = (loading: boolean) => {
    setIsLoading(loading);
  };

  const handleDismissError = () => {
    setError(null);
  };

  return (
    <div className="p-6 bg-gradient-to-r from-gray-50 to-white border-t border-gray-200">
      <div className="max-w-4xl mx-auto">
        {/* Action Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              Pipeline Actions
            </h3>
            <p className="text-sm text-gray-600">
              Validate or clear your AI pipeline
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <ClearCanvasButton variant="outline" size="md" />

            <SubmitButton
              onSuccess={handleSuccess}
              onError={handleError}
              onLoading={handleLoading}
            />
          </div>
        </div>

        {/* Error Display */}
        <ErrorMessage
          error={error}
          title="Validation Error"
          dismissable={true}
          onDismiss={handleDismissError}
          className="mb-4"
        />

        {/* Status Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start">
            <svg
              className="h-5 w-5 text-blue-400 mt-0.5 mr-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <p className="text-sm text-blue-800">
                <strong>Tip:</strong> After validation, results will appear as a
                non-blocking toast notification. The pipeline must be a Directed
                Acyclic Graph (DAG) to execute properly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ActionPanel;
