export const MIGRATION_STATUS = {
  IDLE: "IDLE",
  FILE_SELECTED: "FILE_SELECTED",
  CONFIGURING: "CONFIGURING",
  PROCESSING: "PROCESSING",
  COMPLETED: "COMPLETED",
};

export const OUTPUT_STATUS = {
  IDLE: "IDLE",
  PROCESSING: "PROCESSING",
  SUCCESS: "SUCCESS",
  ERROR: "ERROR",
};

export const ACCEPTED_FILE_EXTENSIONS = ["json"];

export const MAX_FILE_SIZE_BYTES =
  30 * 1024 * 1024;

export const MIGRATION_OPERATIONS = [
  {
    id: "bpmn",
    label: "BPMN XML",
    shortLabel: "BPMN",
    endpoint: "/api/migration/bpmn",
    fileExtension: "bpmn",
    mimeType: "application/xml;charset=utf-8",
  },
  {
    id: "java",
    label: "Java Migration Code",
    shortLabel: "Java",
    endpoint: "/api/migration/java",
    fileExtension: "java",
    mimeType: "text/x-java-source;charset=utf-8",
  },
  {
    id: "documentation",
    label: "Technical Documentation",
    shortLabel: "Documentation",
    endpoint: "/api/migration/documentation",
    fileExtension: "md",
    mimeType: "text/markdown;charset=utf-8",
  },
  {
    id: "overview",
    label: "Migration Overview",
    shortLabel: "Overview",
    endpoint: "/api/migration/overview",
    fileExtension: "md",
    mimeType: "text/markdown;charset=utf-8",
  },
];

export function createInitialOutputs() {
  return MIGRATION_OPERATIONS.reduce(
    function createOutputState(
      outputs,
      operation
    ) {
      outputs[operation.id] = {
        status: OUTPUT_STATUS.IDLE,
        content: "",
        error: "",
        fileName: "",
        mimeType: operation.mimeType,
        durationMs: 0,
        startedAt: null,
        completedAt: null,
      };

      return outputs;
    },
    {}
  );
}