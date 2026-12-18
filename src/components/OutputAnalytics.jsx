import {
  MIGRATION_OPERATIONS,
  OUTPUT_STATUS,
} from "../constants/migrationConstants";

const CHART_COLORS = {
  bpmn: "#15d4c3",
  java: "#6d75ff",
  documentation: "#a466ff",
  overview: "#2dd4a4",
};

function formatDuration(
  durationMs
) {
  if (!durationMs) {
    return "0 sec";
  }

  const seconds =
    durationMs / 1000;

  if (seconds < 60) {
    return (
      seconds.toFixed(1) +
      " sec"
    );
  }

  const minutes =
    Math.floor(seconds / 60);

  const remainingSeconds =
    Math.round(seconds % 60);

  return (
    minutes +
    "m " +
    remainingSeconds +
    "s"
  );
}

export default function OutputAnalytics({
  outputs,
}) {
  const durations =
    MIGRATION_OPERATIONS.map(
      function getDuration(
        operation
      ) {
        return (
          outputs[operation.id]
            ?.durationMs || 0
        );
      }
    );

  const maximumDuration =
    Math.max(
      ...durations,
      1
    );

  return (
    <section className="analytics-section">
      <div className="analytics-heading">
        <div>
          <span className="eyebrow">
            SESSION ANALYTICS
          </span>

          <h2>
            Output generation timings
          </h2>
        </div>

        <p>
          Duration measured in the
          browser from request start to
          response completion.
        </p>
      </div>

      <div className="analytics-grid">
        {MIGRATION_OPERATIONS.map(
          function renderChart(
            operation
          ) {
            const output =
              outputs[operation.id];

            const durationMs =
              output?.durationMs || 0;

            const percentage =
              durationMs > 0
                ? Math.max(
                    4,
                    Math.round(
                      durationMs /
                        maximumDuration *
                        100
                    )
                  )
                : 0;

            const color =
              CHART_COLORS[
                operation.id
              ];

            const isSuccessful =
              output?.status ===
              OUTPUT_STATUS.SUCCESS;

            return (
              <article
                className="timing-card"
                key={operation.id}
              >
                <div
                  className="timing-chart"
                  style={{
                    background:
                      "conic-gradient(" +
                      color +
                      " " +
                      percentage +
                      "%, #17243b " +
                      percentage +
                      "%)",
                  }}
                >
                  <div className="timing-chart-center">
                    <strong>
                      {formatDuration(
                        durationMs
                      )}
                    </strong>

                    <span>
                      {isSuccessful
                        ? "Completed!!!"
                        : output?.status ||
                          "Waiting!!!"}
                    </span>
                  </div>
                </div>

                <div className="timing-card-copy">
                  <strong>
                    {operation.shortLabel}
                  </strong>

                  <span>
                    {durationMs > 0
                      ? percentage +
                        "% of longest"
                      : "No timing yet"}
                  </span>
                </div>
              </article>
            );
          }
        )}
      </div>
    </section>
  );
}