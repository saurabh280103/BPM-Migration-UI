import apiClient from "./apiClient";

import {
  MIGRATION_OPERATIONS,
} from "../constants/migrationConstants";

function removeCodeFence(content) {
  if (typeof content !== "string") {
    return "";
  }

  let cleanedContent = content.trim();

  if (cleanedContent.startsWith("```")) {
    const firstLineBreak =
      cleanedContent.indexOf("\n");

    if (firstLineBreak !== -1) {
      cleanedContent =
        cleanedContent
          .substring(firstLineBreak + 1)
          .trim();
    }
  }

  if (cleanedContent.endsWith("```")) {
    cleanedContent =
      cleanedContent
        .substring(
          0,
          cleanedContent.length - 3
        )
        .trim();
  }

  return cleanedContent;
}

function removeFileExtension(fileName) {
  const lastDotPosition =
    fileName.lastIndexOf(".");

  if (lastDotPosition <= 0) {
    return fileName;
  }

  return fileName.substring(
    0,
    lastDotPosition
  );
}

function createOutputFileName(
  inputFileName,
  operation
) {
  const baseName =
    removeFileExtension(
      inputFileName
    );

  return (
    baseName +
    "-" +
    operation.id +
    "." +
    operation.fileExtension
  );
}

export async function generateOperation({
  operation,
  file,
  signal,
}) {
  if (!operation) {
    throw new Error(
      "A migration operation is required."
    );
  }

  if (!file) {
    throw new Error(
      "A ServiceNow JSON export is required."
    );
  }

  const formData = new FormData();

  formData.append(
    "file",
    file
  );

  const response =
    await apiClient.post(
      operation.endpoint,
      formData,
      {
        signal,
        responseType: "text",

        headers: {
          Accept:
            "text/plain, application/xml, text/xml, text/markdown",
        },
      }
    );

  const content =
    removeCodeFence(
      response.data
    );

  if (!content) {
    throw new Error(
      operation.label +
        " returned an empty response."
    );
  }

  return {
    id: operation.id,
    label: operation.label,
    content: content,

    fileName:
      createOutputFileName(
        file.name,
        operation
      ),

    mimeType:
      operation.mimeType,
  };
}

export async function generateSingleOutput({
  operation,
  file,
  signal,
}) {
  return generateOperation({
    operation,
    file,
    signal,
  });
}

export async function generateAllOutputs({
  file,
  signal,
  onOperationStart,
  onOperationSuccess,
  onOperationError,
}) {
  if (!file) {
    throw new Error(
      "A ServiceNow JSON export is required."
    );
  }

  const requests =
    MIGRATION_OPERATIONS.map(
      async function generateOutput(
        operation
      ) {
        if (onOperationStart) {
          onOperationStart(
            operation
          );
        }

        try {
          const result =
            await generateOperation({
              operation,
              file,
              signal,
            });

          if (onOperationSuccess) {
            onOperationSuccess(
              operation,
              result
            );
          }

          return {
            operationId:
              operation.id,

            success: true,
            result: result,
          };
        } catch (error) {
          if (onOperationError) {
            onOperationError(
              operation,
              error
            );
          }

          return {
            operationId:
              operation.id,

            success: false,
            error: error,
          };
        }
      }
    );

  return Promise.all(requests);
}