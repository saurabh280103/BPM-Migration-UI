import {
  Download,
  X,
} from "lucide-react";

import GeneratedOutputPanel from "./GeneratedOutputPanel";
import OutputCard from "./OutputCard";

import {
  MIGRATION_OPERATIONS,
} from "../constants/migrationConstants";

export default function MigrationProgress({
  outputs,
  selectedOperations = [],
  completedCount,
  failedCount,
  isProcessing,
  selectedOutputId,
  onSelectOutput,
  onCancel,
  onRetry,
  onDownload,
  onDownloadAll,
  onReset,
}) {

  // Show only selected operations
  const visibleOperations =
    MIGRATION_OPERATIONS.filter(
      (operation) =>
        selectedOperations.includes(
          operation.id
        )
    );

  // Find the currently selected output
  const selectedOperation =
    visibleOperations.find(
      (operation) =>
        operation.id === selectedOutputId
    ) || visibleOperations[0];

  const selectedOutput =
    selectedOperation
      ? outputs[selectedOperation.id]
      : null;

  return (
    <div>

      <div className="generation-heading">
        <div>

          <p
            className={
              isProcessing
                ? "eyebrow amber"
                : "eyebrow success"
            }
          >
            STEP 03
          </p>

          <h2>
            {isProcessing
              ? "Generating migration outputs"
              : "Migration outputs ready"}
          </h2>

          <p className="section-description">
            {completedCount} successful,{" "}
            {failedCount} failed
          </p>

        </div>

        <div className="generation-actions">
          {isProcessing ? (
            <button
              type="button"
              className="secondary-button"
              onClick={onCancel}
            >
              <X size={15} />
              Cancel
            </button>
          ) : (
            <>
              <button
                type="button"
                className="primary-button"
                onClick={onDownloadAll}
                disabled={completedCount === 0}
              >
                <Download size={16} />
                Download All as ZIP
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={onReset}
              >
                Start new migration
              </button>
            </>
          )}
        </div>

      </div>

      <div className="generation-workspace">

        {/* Left Panel */}

        <section className="generation-files-panel">

          <div className="generation-panel-title">

            <span className="eyebrow">
              FILES
            </span>

            <h3>
              Generated files
            </h3>

          </div>

          <div className="generation-files-list">

            {visibleOperations.map(
              (operation) => (
                <OutputCard
                  key={operation.id}
                  operation={operation}
                  output={
                    outputs[operation.id]
                  }
                  selected={
                    selectedOperation?.id ===
                    operation.id
                  }
                  onSelect={onSelectOutput}
                  onRetry={onRetry}
                />
              )
            )}

          </div>

        </section>

        {/* Right Panel */}

        {selectedOperation && (
          <GeneratedOutputPanel
            operation={selectedOperation}
            output={selectedOutput}
            onDownload={onDownload}
          />
        )}

      </div>

    </div>
  );
}