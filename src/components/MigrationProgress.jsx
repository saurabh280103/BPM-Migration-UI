import {
  X,
} from "lucide-react";

import OutputCard from "./OutputCard";

import {
  MIGRATION_OPERATIONS,
} from "../constants/migrationConstants";

export default function MigrationProgress({
  outputs,
  completedCount,
  failedCount,
  isProcessing,
  onCancel,
  onRetry,
  onDownload,
  onReset,
}) {
  const finishedCount =
    completedCount + failedCount;

  return (
    <div>
      <p
        className={
          isProcessing
            ? "eyebrow amber"
            : "eyebrow success"
        }
      >
        Step 3
      </p>

      <h2>
        {isProcessing
          ? "Generating migration outputs"
          : `${completedCount} of 4 outputs generated successfully`}
      </h2>

      <p className="section-description">
        {isProcessing
          ? "The backend is processing all four operations in parallel."
          : finishedCount === 4
            ? "Review and download each successful output below."
            : "Some operations are still incomplete."}
      </p>

      <div className="outputs-grid">
        {MIGRATION_OPERATIONS.map(
          (operation) => (
            <OutputCard
              key={operation.id}
              operation={operation}
              output={
                outputs[
                  operation.id
                ]
              }
              onDownload={
                onDownload
              }
              onRetry={onRetry}
            />
          )
        )}
      </div>

      <div className="button-row">
        {isProcessing ? (
          <button
            type="button"
            className="secondary-button button-with-icon"
            onClick={onCancel}
          >
            <X size={16} />
            Cancel requests
          </button>
        ) : (
          <button
            type="button"
            className="secondary-button"
            onClick={onReset}
          >
            Start new migration
          </button>
        )}
      </div>
    </div>
  );
}