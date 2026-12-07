/**
 * Converts generated text into a browser Blob
 * and downloads it as a file.
 */
export function downloadTextFile({
  content,
  fileName,
  mimeType,
}) {
  if (
    typeof content !== "string" ||
    !content.trim()
  ) {
    throw new Error(
      "No generated content is available."
    );
  }

  const safeFileName =
    fileName || "generated-output.txt";

  const safeMimeType =
    mimeType || "text/plain;charset=utf-8";

  const blob = new Blob(
    [content],
    {
      type: safeMimeType,
    }
  );

  const objectUrl =
    URL.createObjectURL(blob);

  const downloadLink =
    document.createElement("a");

  downloadLink.href = objectUrl;
  downloadLink.download = safeFileName;
  downloadLink.style.display = "none";

  document.body.appendChild(
    downloadLink
  );

  downloadLink.click();
  downloadLink.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 1000);
}