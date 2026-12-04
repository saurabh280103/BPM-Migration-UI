import {
  Braces,
  FileCode2,
  FileText,
  Workflow,
} from "lucide-react";

import {
  MIGRATION_OPERATIONS,
} from "../constants/migrationConstants";

const OUTPUT_ICONS = {
  bpmn: Workflow,
  java: Braces,
  documentation: FileText,
  overview: FileCode2,
};

export default function MigrationConfiguration({
  file,
  onBack,
  onGenerate,
}) {
  return (
    <div>
      <p className="eyebrow purple">
        Step 2
      </p>

      <h2>Confirm generated outputs</h2>

      <p className="section-description">
        The same JSON file will be sent to four
        migration endpoints in parallel.
      </p>

      <div className="selected-file">
        <div className="selected-file-details">
          <strong>
            {file?.name ||
              "No file selected"}
          </strong>

          <span>
            ServiceNow JSON export
          </span>
        </div>
      </div>

      <div className="output-selection-list">
        {MIGRATION_OPERATIONS.map(
          (operation) => {
            const Icon =
              OUTPUT_ICONS[
                operation.id
              ];

            return (
              <div
                className="output-selection-row"
                key={operation.id}
              >
                <div className="output-selection-icon">
                  <Icon
                    size={18}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <strong>
                    {operation.label}
                  </strong>

                  <span>
                    {operation.endpoint}
                  </span>
                </div>
              </div>
            );
          }
        )}
      </div>

      <div className="button-row">
        <button
          type="button"
          className="secondary-button"
          onClick={onBack}
        >
          Back
        </button>

        <button
          type="button"
          className="primary-button"
          onClick={onGenerate}
        >
          Generate all outputs
        </button>
      </div>
    </div>
  );
}