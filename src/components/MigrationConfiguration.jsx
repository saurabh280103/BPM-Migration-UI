import {
  Braces,
  FileCode2,
  FileText,
  Workflow,
} from "lucide-react";
import PlatformIdentity from "./PlatformIdentity";
import {
  MIGRATION_OPERATIONS,
} from "../constants/migrationConstants";
import {
  ArrowRight,
} from "lucide-react";
const OUTPUT_ICONS = {
  bpmn: Workflow,
  java: Braces,
  documentation: FileText,
  overview: FileCode2,
};

export default function MigrationConfiguration({
  file,
  selectedPlatform = "auto",
  selectedOperations = [],
  onSelectionChange,
  onBack,
  onGenerate,
}) {
  const selectedCount = selectedOperations.length;

  const allSelected =
    selectedCount === MIGRATION_OPERATIONS.length;

  function handleSelectAll(event) {
    if (event.target.checked) {
      onSelectionChange(
        MIGRATION_OPERATIONS.map(
          (operation) => operation.id
        )
      );
    } else {
      onSelectionChange([]);
    }
  }

  function handleOperationChange(operationId) {
    const isSelected =
      selectedOperations.includes(operationId);

    if (isSelected) {
      onSelectionChange(
        selectedOperations.filter(
          (id) => id !== operationId
        )
      );
    } else {
      onSelectionChange([
        ...selectedOperations,
        operationId,
      ]);
    }
  }

  function handleGenerate() {
    if (selectedCount === 0) {
      return;
    }

    onGenerate();
  }

  return (
    <div>
      <p className="eyebrow purple">
        Step 2
      </p>

      <h2>
        Configure Migration Outputs
      </h2>

      <p className="section-description">
        Select which outputs you want to generate
        from your uploaded XML file.
      </p>

      <div className="selected-file">
        <div className="selected-file-details">
          <strong>
            {file?.name || "No file selected"}
          </strong>

          <span>
            XML Export | Source:{" "}
            {selectedPlatform.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="migration-direction">

        <div className="migration-direction-heading">
          <span className="eyebrow">
            MIGRATION TARGET
          </span>

          <h3>
            Source to Target Platform
          </h3>
        </div>

        <div className="migration-direction-flow">

          <div className="migration-platform-card">

            <span className="migration-platform-label">
              SOURCE
            </span>

            <PlatformIdentity
              platform={selectedPlatform}
            />

          </div>

          <div className="migration-direction-arrow">
            <ArrowRight size={22} />
          </div>

          <div className="migration-platform-card">

            <span className="migration-platform-label">
              TARGET
            </span>

            <span className="platform-identity">

              <span className="platform-identity-icon target-icon">
                <Workflow size={19} />
              </span>

              <span className="platform-identity-name">
                Camunda 8
              </span>

            </span>

          </div>

        </div>

      </div>

      {/* Select All */}

      <div className="output-select-all">
        <label>
          <input
            type="checkbox"
            checked={allSelected}
            onChange={handleSelectAll}
          />

          <strong>Select All Outputs</strong>
        </label>

        <span>
          {selectedCount} of{" "}
          {MIGRATION_OPERATIONS.length} selected
        </span>
      </div>

      {/* Individual Outputs */}

      <div className="output-selection-list">
        {MIGRATION_OPERATIONS.map((operation) => {
          const Icon =
            OUTPUT_ICONS[operation.id];

          const isSelected =
            selectedOperations.includes(
              operation.id
            );

          return (
            <label
              className={
                isSelected
                  ? "output-selection-row output-row-selected"
                  : "output-selection-row"
              }
              key={operation.id}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() =>
                  handleOperationChange(
                    operation.id
                  )
                }
                className="output-checkbox"
              />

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
            </label>
          );
        })}
      </div>

      {selectedCount === 0 && (
        <p
          className="inline-error"
          role="alert"
        >
          Select at least one output to continue.
        </p>
      )}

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
          onClick={handleGenerate}
          disabled={selectedCount === 0}
        >
          Generate {selectedCount}{" "}
          {selectedCount === 1
            ? "Output"
            : "Outputs"}
        </button>
      </div>
    </div>
  );
}