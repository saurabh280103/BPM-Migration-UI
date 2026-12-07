import {
  Check,
  Download,
  FileUp,
  Play,
  Settings2,
} from "lucide-react";

import {
  MIGRATION_STATUS,
} from "../constants/migrationConstants";

const PAGE_STEPS = [
  {
    number: 1,
    label: "Upload",
    description: "Select export",
    Icon: FileUp,
  },
  {
    number: 2,
    label: "Confirm",
    description: "Review outputs",
    Icon: Settings2,
  },
  {
    number: 3,
    label: "Generate",
    description: "Create files",
    Icon: Play,
  },
  {
    number: 4,
    label: "Download",
    description: "Save outputs",
    Icon: Download,
  },
];

function getCurrentStep(status) {
  switch (status) {
    case MIGRATION_STATUS.CONFIGURING:
      return 2;

    case MIGRATION_STATUS.PROCESSING:
      return 3;

    case MIGRATION_STATUS.COMPLETED:
      return 4;

    default:
      return 1;
  }
}

export default function ProgressStepper({
  status,
}) {
  const currentStep =
    getCurrentStep(status);

  return (
    <section
      className="round-stepper"
      aria-label="Migration progress"
    >
      {PAGE_STEPS.map(
        function renderStep(step) {
          const isComplete =
            step.number < currentStep;

          const isCurrent =
            step.number ===
            currentStep;

          const Icon = step.Icon;

          let className =
            "round-step";

          if (isComplete) {
            className +=
              " round-step-complete";
          }

          if (isCurrent) {
            className +=
              " round-step-current";
          }

          return (
            <div
              className={className}
              key={step.number}
            >
              <div className="round-step-node">
                {isComplete ? (
                  <Check
                    size={18}
                    aria-hidden="true"
                  />
                ) : (
                  <Icon
                    size={17}
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="round-step-copy">
                <strong>
                  {step.label}
                </strong>

                <span>
                  {step.description}
                </span>
              </div>

              {step.number <
                PAGE_STEPS.length && (
                <div className="round-step-line">
                  <div
                    className={
                      isComplete
                        ? "round-step-line-value complete"
                        : "round-step-line-value"
                    }
                  />
                </div>
              )}
            </div>
          );
        }
      )}
    </section>
  );
}