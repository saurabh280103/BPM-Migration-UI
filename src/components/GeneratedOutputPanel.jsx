import {
  Download,
  FileSearch,
  LoaderCircle,
} from "lucide-react";

import {
  OUTPUT_STATUS,
} from "../constants/migrationConstants";

function formatDuration(
  durationMs
) {
  if (!durationMs) {
    return "Not available";
  }

  const seconds =
    durationMs / 1000;

  if (seconds < 60) {
    return (
      seconds.toFixed(1) +
      " seconds"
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

export default function GeneratedOutputPanel({
  operation,
  output,
  onDownload,
}) {
  const isSuccessful =
    output?.status ===
    OUTPUT_STATUS.SUCCESS;

  const isProcessing =
    output?.status ===
    OUTPUT_STATUS.PROCESSING;

  return (
    <section className="generated-output-panel">
      <div className="generated-output-header">
        <div>
          <span className="eyebrow">
            GENERATED OUTPUT
          </span>

          <h2>
            {operation?.label ||
              "Select an output"}
          </h2>
        </div>

        {isSuccessful && (
          <button
            type="button"
            className="primary-button generated-download-button"
            onClick={function download() {
              onDownload(operation.id);
            }}
          >
            <Download size={16} />
            Download
          </button>
        )}
      </div>

      {isProcessing && (
        <div className="generated-output-empty">
          <LoaderCircle
            className="spin"
            size={28}
          />

          <strong>
            Generating output
          </strong>

          <span>
            The response will appear
            here when completed.
          </span>
        </div>
      )}

      {isSuccessful && (
        <>
          <div className="generated-output-meta">
            <span>
              File
              <strong>
                {output.fileName}
              </strong>
            </span>

            <span>
              Generation time
              <strong>
                {formatDuration(
                  output.durationMs
                )}
              </strong>
            </span>

            <span>
              Size
              <strong>
                {new Blob([
                  output.content,
                ]).size.toLocaleString()}
                {" bytes"}
              </strong>
            </span>
          </div>

          <pre className="generated-output-preview">
            {output.content}
          </pre>
        </>
      )}

      {!isSuccessful &&
        !isProcessing && (
          <div className="generated-output-empty">
            <FileSearch size={30} />

            <strong>
              No generated output
            </strong>

            <span>
              Select a generated file
              from the left side.
            </span>
          </div>
        )}
    </section>
  );
}