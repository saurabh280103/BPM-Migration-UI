import {
  useMemo,
  useRef,
  useState,
} from "react";

import {
  downloadOutputsAsZip,
} from "../services/zipDownloadService";

import {
  generateAllOutputs,
  generateSingleOutput,
} from "../api/migrationApi";

import {
  downloadTextFile,
} from "../services/downloadService";

import {
  ACCEPTED_FILE_EXTENSIONS,
  createInitialOutputs,
  MAX_FILE_SIZE_BYTES,
  MIGRATION_OPERATIONS,
  MIGRATION_STATUS,
  OUTPUT_STATUS,
} from "../constants/migrationConstants";

export function useMigration() {
  const [file, setFile] = useState(null);

  const [selectedOperations, setSelectedOperations] =
    useState(
      MIGRATION_OPERATIONS.map(
        (operation) => operation.id
      )
    );

  const [selectedPlatform, setSelectedPlatform] =
    useState("auto");

  const [status, setStatus] = useState(
    MIGRATION_STATUS.IDLE
  );

  const [outputs, setOutputs] = useState(
    createInitialOutputs()
  );

  const [
    selectedOutputId,
    setSelectedOutputId,
  ] = useState("bpmn");

  const requestStartTimesRef =
    useRef({});

  const [
    generalError,
    setGeneralError,
  ] = useState("");

  const abortControllersRef = useRef(
    new Set()
  );

  /**
   * Number of successfully generated outputs.
   */
  const completedCount = useMemo(() => {
    return Object.values(outputs).filter(
      (output) =>
        output.status ===
        OUTPUT_STATUS.SUCCESS
    ).length;
  }, [outputs]);

  /**
   * Number of failed outputs.
   */
  const failedCount = useMemo(() => {
    return Object.values(outputs).filter(
      (output) =>
        output.status ===
        OUTPUT_STATUS.ERROR
    ).length;
  }, [outputs]);

  /**
   * Number of outputs currently being generated.
   */
  const processingCount = useMemo(() => {
    return Object.values(outputs).filter(
      (output) =>
        output.status ===
        OUTPUT_STATUS.PROCESSING
    ).length;
  }, [outputs]);

  /**
   * Aborts every currently running request.
   */
  function abortAllRequests() {
    abortControllersRef.current.forEach(
      (controller) => {
        controller.abort();
      }
    );

    abortControllersRef.current.clear();
  }

  /**
   * Updates one output without replacing the other outputs.
   */
  function updateOutput(
    operationId,
    changes
  ) {
    setOutputs((currentOutputs) => ({
      ...currentOutputs,

      [operationId]: {
        ...currentOutputs[operationId],
        ...changes,
      },
    }));
  }

  /**
   * Validates and stores the selected ServiceNow JSON file.
   */
  function selectFile(selectedFile) {
    setGeneralError("");

    if (!selectedFile) {
      return;
    }

    const fileName =
      selectedFile.name.toLowerCase();

    if (!fileName.endsWith(".xml")) {
      setFile(null);

      setGeneralError(
        "Upload a valid ServiceNow xml export."
      );

      setStatus(
        MIGRATION_STATUS.IDLE
      );

      return;
    }

    if (selectedFile.size === 0) {
      setFile(null);

      setGeneralError(
        "The selected xml file is empty."
      );

      setStatus(
        MIGRATION_STATUS.IDLE
      );

      return;
    }

    if (
      selectedFile.size >
      MAX_FILE_SIZE_BYTES
    ) {
      setFile(null);

      setGeneralError(
        "The xml file must be 30 MB or smaller."
      );

      setStatus(
        MIGRATION_STATUS.IDLE
      );

      return;
    }

    setFile(selectedFile);

    setOutputs(
      createInitialOutputs()
    );

    setGeneralError("");

    setStatus(
      MIGRATION_STATUS.FILE_SELECTED
    );
  }

  /**
   * Removes the selected file and clears the session.
   */
  function removeFile() {
    abortAllRequests();

    setFile(null);

    setOutputs(
      createInitialOutputs()
    );

    setGeneralError("");

    setStatus(
      MIGRATION_STATUS.IDLE
    );
  }

  /**
   * Opens the confirmation screen.
   */
  function openConfiguration() {
    if (!file) {
      setGeneralError(
        "Select a xml file before continuing."
      );

      return;
    }

    setGeneralError("");

    setStatus(
      MIGRATION_STATUS.CONFIGURING
    );
  }

  /**
   * Returns from confirmation to the upload screen.
   */
  function backToUpload() {
    setGeneralError("");

    setStatus(
      MIGRATION_STATUS.FILE_SELECTED
    );
  }

  /**
   * Sends the selected file to all four endpoints concurrently.
   */
  async function startGeneration() {
    if (!file) {
      setGeneralError(
        "Select a ServiceNow xml export before generating outputs."
      );

      return;
    }

    abortAllRequests();

    const controller =
      new AbortController();

    abortControllersRef.current.add(
      controller
    );

    requestStartTimesRef.current = {};

    setGeneralError("");
    setSelectedOutputId(
  selectedOperations[0] || "bpmn"
);
    setOutputs(createInitialOutputs());
    setStatus(MIGRATION_STATUS.PROCESSING);

    try {
      await generateAllOutputs({
        file,
        platform: selectedPlatform,
        selectedOperations,
        signal: controller.signal,

        onOperationStart: function handleStart(
          operation
        ) {
          const startedAt =
            performance.now();

          requestStartTimesRef.current[
            operation.id
          ] = startedAt;

          updateOutput(operation.id, {
            status:
              OUTPUT_STATUS.PROCESSING,
            content: "",
            error: "",
            fileName: "",
            mimeType:
              operation.mimeType,
            durationMs: 0,
            startedAt:
              Date.now(),
            completedAt: null,
          });
        },

        onOperationSuccess:
          function handleSuccess(
            operation,
            result
          ) {
            const finishedAt =
              performance.now();

            const startedAt =
              requestStartTimesRef.current[
              operation.id
              ] || finishedAt;

            const durationMs =
              Math.round(
                finishedAt - startedAt
              );

            updateOutput(operation.id, {
              status:
                OUTPUT_STATUS.SUCCESS,
              content: result.content,
              error: "",
              fileName:
                result.fileName,
              mimeType:
                result.mimeType,
              durationMs: durationMs,
              completedAt:
                Date.now(),
            });

            setSelectedOutputId(
              function selectFirstResult(
                currentId
              ) {
                const currentOutput =
                  outputs[currentId];

                if (
                  !currentOutput ||
                  currentOutput.status !==
                  OUTPUT_STATUS.SUCCESS
                ) {
                  return operation.id;
                }

                return currentId;
              }
            );
          },

        onOperationError:
          function handleError(
            operation,
            requestError
          ) {
            const finishedAt =
              performance.now();

            const startedAt =
              requestStartTimesRef.current[
              operation.id
              ] || finishedAt;

            const durationMs =
              Math.round(
                finishedAt - startedAt
              );

            const wasCancelled =
              requestError?.name ===
              "AbortError" ||
              requestError?.name ===
              "CanceledError" ||
              requestError?.code ===
              "ERR_CANCELED" ||
              requestError?.message ===
              "Generation was cancelled.";

            updateOutput(operation.id, {
              status:
                OUTPUT_STATUS.ERROR,
              content: "",
              fileName: "",
              durationMs: durationMs,
              completedAt:
                Date.now(),
              error: wasCancelled
                ? "Generation was cancelled."
                : requestError?.message ||
                operation.label +
                " generation failed.",
            });
          },
      });

      setStatus(
        MIGRATION_STATUS.COMPLETED
      );
    } catch (requestError) {
      setGeneralError(
        requestError?.message ||
        "Output generation could not be completed."
      );

      setStatus(
        MIGRATION_STATUS.COMPLETED
      );
    } finally {
      abortControllersRef.current.delete(
        controller
      );
    }
  }

  /**
   * Cancels all four backend requests.
   */
  function cancelGeneration() {
    abortAllRequests();
  }

  /**
   * Retries only the selected failed operation.
   */
  async function retryOperation(
    operationId
  ) {
    const operation =
      MIGRATION_OPERATIONS.find(
        function findOperation(item) {
          return item.id === operationId;
        }
      );

    if (!operation || !file) {
      return;
    }

    const controller =
      new AbortController();

    abortControllersRef.current.add(
      controller
    );

    const startedAt =
      performance.now();

    requestStartTimesRef.current[
      operation.id
    ] = startedAt;

    setGeneralError("");

    updateOutput(operation.id, {
      status:
        OUTPUT_STATUS.PROCESSING,
      content: "",
      error: "",
      fileName: "",
      durationMs: 0,
      startedAt: Date.now(),
      completedAt: null,
    });

    try {
      const result =
        await generateSingleOutput({
          operation,
          file,
          platform: selectedPlatform,
          signal: controller.signal,
        });

      const durationMs =
        Math.round(
          performance.now() -
          startedAt
        );

      updateOutput(operation.id, {
        status:
          OUTPUT_STATUS.SUCCESS,
        content: result.content,
        error: "",
        fileName: result.fileName,
        mimeType: result.mimeType,
        durationMs: durationMs,
        completedAt: Date.now(),
      });

      setSelectedOutputId(
        operation.id
      );
    } catch (requestError) {
      const durationMs =
        Math.round(
          performance.now() -
          startedAt
        );

      updateOutput(operation.id, {
        status:
          OUTPUT_STATUS.ERROR,
        content: "",
        fileName: "",
        durationMs: durationMs,
        completedAt: Date.now(),
        error:
          requestError?.message ||
          operation.label +
          " generation failed.",
      });
    } finally {
      abortControllersRef.current.delete(
        controller
      );
    }
  }

  /**
   * Downloads one successfully generated output.
   */
  function downloadOutput(
    operationId
  ) {
    const output =
      outputs[operationId];

    if (!output) {
      setGeneralError(
        "The selected output does not exist."
      );

      return;
    }

    if (
      output.status !==
      OUTPUT_STATUS.SUCCESS ||
      !output.content
    ) {
      setGeneralError(
        "The selected output is not available for download."
      );

      return;
    }

    try {
      downloadTextFile({
        content: output.content,

        fileName:
          output.fileName,

        mimeType:
          output.mimeType,
      });

      setGeneralError("");
    } catch (error) {
      setGeneralError(
        error?.message ||
        "The output could not be downloaded."
      );
    }
  }

  async function downloadAllOutputs() {
  setGeneralError("");

  try {
    await downloadOutputsAsZip({
      outputs,
      inputFileName:
        file?.name || "migration",
    });
  } catch (error) {
    setGeneralError(
      error?.message ||
        "Unable to download generated outputs as ZIP."
    );
  }
}

  /**
   * Clears the entire migration session.
   */
  function resetMigration() {
    abortAllRequests();

    setFile(null);

    setSelectedOperations(
      MIGRATION_OPERATIONS.map(
        (operation) => operation.id
      )
    );

    setSelectedPlatform("auto");

    setOutputs(
      createInitialOutputs()
    );

    setSelectedOutputId("bpmn");
    requestStartTimesRef.current = {};

    setGeneralError("");

    setStatus(
      MIGRATION_STATUS.IDLE
    );
  }

  return {
    file,
    selectedPlatform,
    selectedOperations,
    status,
    outputs,
    generalError,

    completedCount,
    failedCount,
    processingCount,
    selectedOutputId,

    setSelectedPlatform,
    setSelectedOperations,
    setSelectedOutputId,
    selectFile,
    removeFile,
    openConfiguration,
    backToUpload,
    startGeneration,
    cancelGeneration,
    retryOperation,
    downloadOutput,
    downloadAllOutputs,
    resetMigration,
  };
}