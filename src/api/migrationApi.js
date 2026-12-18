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
    removeFileExtension(inputFileName);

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
  platform = "auto",
  signal,
}) {
  if (!operation) {
    throw new Error(
      "A migration operation is required."
    );
  }

  if (!file) {
    throw new Error(
      "An XML file is required."
    );
  }

  if (!file.name.toLowerCase().endsWith(".xml")) {
    throw new Error(
      "Only XML files are supported."
    );
  }

  const formData = new FormData();

  formData.append("file", file);

  const response = await apiClient.post(
    operation.endpoint,
    formData,
    {
      signal,

      params: {
        platform,
      },

      responseType: "text",

      headers: {
        Accept:
          "text/plain, application/xml, text/xml, text/markdown",
      },
    }
  );

  const content =
    removeCodeFence(response.data);

  if (!content) {
    throw new Error(
      operation.label +
      " returned an empty response."
    );
  }

  return {
    id: operation.id,
    label: operation.label,
    content,

    fileName:
      createOutputFileName(
        file.name,
        operation
      ),

    mimeType: operation.mimeType,
  };
}


export async function generateSingleOutput({
  operation,
  file,
  platform = "auto",
  signal,
}) {
  return generateOperation({
    operation,
    file,
    platform,
    signal,
  });
}


export async function generateAllOutputs({
  file,
  platform = "auto",
  selectedOperations,
  signal,
  onOperationStart,
  onOperationSuccess,
  onOperationError,
}) {
  if (!file) {
    throw new Error(
      "An XML file is required."
    );
  }

  const results = [];

  const operationsToGenerate =
    MIGRATION_OPERATIONS.filter(
      (operation) =>
        selectedOperations.includes(operation.id)
    );

  if (operationsToGenerate.length === 0) {
    throw new Error(
      "Select at least one output to generate."
    );
  }

  for (const operation of operationsToGenerate) {
    if (signal?.aborted) {
      throw new DOMException(
        "Generation was cancelled.",
        "AbortError"
      );
    }

    if (onOperationStart) {
      onOperationStart(operation);
    }

    try {
      const result =
        await generateOperation({
          operation,
          file,
          platform,
          signal,
        });

      if (onOperationSuccess) {
        onOperationSuccess(
          operation,
          result
        );
      }

      results.push({
        operationId: operation.id,
        success: true,
        result,
      });

    } catch (error) {
      if (signal?.aborted) {
        throw error;
      }

      if (onOperationError) {
        onOperationError(
          operation,
          error
        );
      }

      results.push({
        operationId: operation.id,
        success: false,
        error,
      });
    }
  }

  return results;
}