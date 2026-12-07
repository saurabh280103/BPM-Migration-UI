import {
  X,
} from "lucide-react";

import GeneratedOutputPanel from "./GeneratedOutputPanel";
import OutputCard from "./OutputCard";

import {
  MIGRATION_OPERATIONS,
} from "../constants/migrationConstants";

export default function MigrationProgress({
  outputs,
  completedCount,
  failedCount,
  isProcessing,
  selectedOutputId,
  onSelectOutput,
  onCancel,
  onRetry,
  onDownload,
  onReset,
}) {
  const selectedOperation =
    MIGRATION_OPERATIONS.find(
      function findOperation(
        operation
      ) {
        return (
          operation.id ===
          selectedOutputId
        );
      }
    ) ||
    MIGRATION_OPERATIONS[0];

  const selectedOutput =
    outputs[selectedOperation.id];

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
            {completedCount} successful,
            {" "}
            {failedCount} failed
          </p>
        </div>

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
          <button
            type="button"
            className="secondary-button"
            onClick={onReset}
          >
            Start new migration
          </button>
        )}
      </div>

      <div className="generation-workspace">
        <section className="generation-files-panel">
          <div className="generation-panel-title">
            <span className="eyebrow">
              FILES
            </span>

            <h3>
              Generational files
            </h3>
          </div>

          <div className="generation-files-list">
            {MIGRATION_OPERATIONS.map(
              function renderOperation(
                operation
              ) {
                return (
                  <OutputCard
                    key={operation.id}
                    operation={operation}
                    output={
                      outputs[
                        operation.id
                      ]
                    }
                    selected={
                      selectedOutputId ===
                      operation.id
                    }
                    onSelect={
                      onSelectOutput
                    }
                    onRetry={onRetry}
                  />
                );
              }
            )}
          </div>
        </section>

        <GeneratedOutputPanel
          operation={
            selectedOperation
          }
          output={selectedOutput}
          onDownload={onDownload}
        />
      </div>
    </div>
  );
}