import {
  MIGRATION_STATUS,
} from "../constants/migrationConstants";

function getStatusLabel(status) {
  const labels = {
    [MIGRATION_STATUS.IDLE]:
      "Waiting",

    [MIGRATION_STATUS.FILE_SELECTED]:
      "File selected",

    [MIGRATION_STATUS.CONFIGURING]:
      "Ready to generate",

    [MIGRATION_STATUS.PROCESSING]:
      "Generating",

    [MIGRATION_STATUS.COMPLETED]:
      "Completed",
  };

  return labels[status] ||
    "Waiting";
}

export default function SessionSummary({
  file,
  status,
  completedCount,
  failedCount,
}) {
  return (
    <aside className="sidebar">
      <section className="glass-card information-card">
        <h3>Generated outputs</h3>

        <div className="information-step">
          <span>01</span>

          <div>
            <strong>BPMN XML</strong>
            <p>
              Camunda-compatible workflow definition.
            </p>
          </div>
        </div>

        <div className="information-step">
          <span>02</span>

          <div>
            <strong>Java code</strong>
            <p>
              Migrated server-side implementation.
            </p>
          </div>
        </div>

        <div className="information-step">
          <span>03</span>

          <div>
            <strong>Documentation</strong>
            <p>
              Technical migration documentation.
            </p>
          </div>
        </div>

        <div className="information-step">
          <span>04</span>

          <div>
            <strong>Overview</strong>
            <p>
              High-level migration summary.
            </p>
          </div>
        </div>
      </section>

      <section className="glass-card summary-card">
        <h3>Session summary</h3>

        <dl>
          <div>
            <dt>Source</dt>

            <dd title={file?.name}>
              {file?.name ||
                "Not selected"}
            </dd>
          </div>

          <div>
            <dt>Successful</dt>
            <dd>
              {completedCount} / 4
            </dd>
          </div>

          <div>
            <dt>Failed</dt>
            <dd>{failedCount}</dd>
          </div>

          <div>
            <dt>Status</dt>
            <dd>
              {getStatusLabel(
                status
              )}
            </dd>
          </div>
        </dl>
      </section>
    </aside>
  );
}