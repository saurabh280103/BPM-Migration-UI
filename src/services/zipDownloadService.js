import JSZip from "jszip";

import {
  MIGRATION_OPERATIONS,
  OUTPUT_STATUS,
} from "../constants/migrationConstants";

export async function downloadOutputsAsZip({
  outputs,
  inputFileName = "migration",
}) {
  const zip = new JSZip();

  let successfulCount = 0;

  for (const operation of MIGRATION_OPERATIONS) {
    const output = outputs[operation.id];

    if (
      output?.status !== OUTPUT_STATUS.SUCCESS ||
      !output.content
    ) {
      continue;
    }

    const fileName =
      output.fileName ||
      `${operation.id}.${operation.fileExtension}`;

    zip.file(fileName, output.content);

    successfulCount++;
  }

  if (successfulCount === 0) {
    throw new Error(
      "No successfully generated outputs are available for ZIP download."
    );
  }

  const zipBlob = await zip.generateAsync({
    type: "blob",
    compression: "DEFLATE",
    compressionOptions: {
      level: 6,
    },
  });

  const baseName = inputFileName.replace(
    /\.[^/.]+$/,
    ""
  );

  const zipFileName =
    `${baseName}-migration-outputs.zip`;

  const downloadUrl =
    URL.createObjectURL(zipBlob);

  const anchor =
    document.createElement("a");

  anchor.href = downloadUrl;
  anchor.download = zipFileName;

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  setTimeout(() => {
    URL.revokeObjectURL(downloadUrl);
  }, 1000);

  return successfulCount;
}