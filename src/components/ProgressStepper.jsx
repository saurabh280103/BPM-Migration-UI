import {
  MIGRATION_STATUS,
} from "../constants/migrationConstants";

const PAGE_STEPS = [
  {
    number: 1,
    label: "Upload",
  },
  {
    number: 2,
    label: "Confirm",
  },
  {
    number: 3,
    label: "Generate",
  },
  {
    number: 4,
    label: "Download",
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
      className="stepper-card"
      aria-label="Migration progress"
    >
      <div className="stepper">
        {PAGE_STEPS.map((step) => {
          const active =
            step.number <= currentStep;

          return (
            <div
              key={step.number}
              className={
                active
                  ? "step step-active"
                  : "step"
              }
            >
              <div className="step-number">
                {step.number}
              </div>

              <span>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="step-progress-track">
        <div
          className="step-progress-value"
          style={{
            width:
              `${currentStep * 25}%`,
          }}
        />
      </div>
    </section>
  );
}