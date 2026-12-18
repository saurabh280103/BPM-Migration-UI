import {
  AlertCircle,
  Check,
  ChevronRight,
  FileCode2,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import {
  OUTPUT_STATUS,
} from "../constants/migrationConstants";

function formatDuration(
  durationMs
) {
  if (!durationMs) {
    return "Not completed";
  }

  if (durationMs < 1000) {
    return durationMs + " ms";
  }

  const seconds =
    durationMs / 1000;

  if (seconds < 60) {
    return (
      seconds.toFixed(1) + " sec"
    );
  }

  const minutes =
    Math.floor(seconds / 60);

  const remainingSeconds =
    Math.round(seconds % 60);

  return (
    minutes +
    " min " +
    remainingSeconds +
    " sec"
  );
}

export default function OutputCard({
  operation,
  output,
  selected,
  onSelect,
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

  let cardClassName =
    "generation-file-card";

  if (selected) {
    cardClassName +=
      " generation-file-selected";
  }

  return (
    <article
      className={cardClassName}
    >
      <button
        type="button"
        className="generation-file-main"
        onClick={function selectCard() {
          onSelect(operation.id);
        }}
      >
        <span className="generation-file-icon">
          <FileCode2 size={19} />
        </span>

        <span className="generation-file-copy">
          <strong>
            {operation.label}
          </strong>

          <small>
            {isProcessing &&
              "Generating..."}

            {isSuccessful &&
              output.fileName}

            {hasFailed &&
              "Generation failed"}

            {output.status ===
              OUTPUT_STATUS.IDLE &&
              "Waiting to start..."}
          </small>

          {output.durationMs > 0 && (
            <span className="file-duration">
              {formatDuration(
                output.durationMs
              )}
            </span>
          )}
        </span>

        <span className="generation-file-status">
          {isProcessing && (
            <LoaderCircle
              className="spin"
              size={17}
            />
          )}

          {isSuccessful && (
            <Check size={17} />
          )}

          {hasFailed && (
            <AlertCircle
              size={17}
            />
          )}

          {!isProcessing &&
            !isSuccessful &&
            !hasFailed && (
              <ChevronRight
                size={17}
              />
            )}
        </span>
      </button>

      {hasFailed && (
        <div className="generation-file-error">
          <span>
            {output.error}
          </span>

          <button
            type="button"
            onClick={function retry() {
              onRetry(operation.id);
            }}
          >
            <RefreshCw size={14} />
            Retry
          </button>
        </div>
      )}
    </article>
  );
}