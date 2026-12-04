import {
  AlertCircle,
  Check,
  Download,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import {
  OUTPUT_STATUS,
} from "../constants/migrationConstants";

export default function OutputCard({
  operation,
  output,
  onDownload,
  onRetry,
}) {
  const isProcessing =
    output.status ===
    OUTPUT_STATUS.PROCESSING;

  const isSuccessful =
    output.status ===
    OUTPUT_STATUS.SUCCESS;

  const hasFailed =
    output.status ===
    OUTPUT_STATUS.ERROR;

  return (
    <article
      className={`output-card output-${output.status.toLowerCase()}`}
    >
      <div className="output-card-header">
        <div>
          <span className="output-label">
            {operation.shortLabel}
          </span>

          <h3>{operation.label}</h3>
        </div>

        <div className="output-status">
          {isProcessing && (
            <>
              <LoaderCircle
                className="spin"
                size={17}
              />

              <span>Generating</span>
            </>
          )}

          {isSuccessful && (
            <>
              <Check size={17} />
              <span>Ready</span>
            </>
          )}

          {hasFailed && (
            <>
              <AlertCircle
                size={17}
              />

              <span>Failed</span>
            </>
          )}
        </div>
      </div>

      {isProcessing && (
        <div className="output-placeholder">
          Generating {operation.label}...
        </div>
      )}

      {isSuccessful && (
        <>
          <pre className="output-preview">
            {output.content}
          </pre>

          <div className="output-card-actions">
            <span>
              {output.fileName}
            </span>

            <button
              type="button"
              className="primary-button button-with-icon"
              onClick={() =>
                onDownload(
                  operation.id
                )
              }
            >
              <Download size={16} />
              Download
            </button>
          </div>
        </>
      )}

      {hasFailed && (
        <div className="output-error">
          <p>
            {output.error ||
              "Generation failed."}
          </p>

          <button
            type="button"
            className="secondary-button button-with-icon"
            onClick={() =>
              onRetry(operation.id)
            }
          >
            <RefreshCw size={16} />
            Retry
          </button>
        </div>
      )}
    </article>
  );
}