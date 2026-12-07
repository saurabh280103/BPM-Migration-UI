// import { FileUp, File, X, AlertCircle } from "lucide-react";
// import { useRef, useState } from "react";

// export default function FileDropZone({ file, onFileSelect, onRemove, error, disabled = false }) {
//     const inputRef = useRef(null);
//     const [dragging, setDragging] = useState(false);

//     function acceptFiles(fileList) {
//         if (fileList?.[0]) onFileSelect(fileList[0]);
//     }

//     return (
//         <section className="panel">
//             <div className="section-heading">
//                 <div><span className="eyebrow">STEP 01</span><h2>Upload ServiceNow export</h2>
//                     <p>Select an application export file to begin.</p></div>
//             </div>
//             <input ref={inputRef} type="file" accept=".json,application/json" hidden
//                 disabled={disabled} onChange={(e) => { acceptFiles(e.target.files); e.target.value = ""; }} />
//             {!file ? (
//                 <button type="button" className={`drop-zone ${dragging ? "dragging" : ""}`}
//                     disabled={disabled} onClick={() => inputRef.current?.click()}
//                     onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
//                     onDragLeave={() => setDragging(false)}
//                     onDrop={(e) => { e.preventDefault(); setDragging(false); acceptFiles(e.dataTransfer.files); }}>
//                     <span className="upload-icon"><FileUp size={26} /></span>
//                     <strong>Drop your export file here</strong>
//                     <span>or <span className="browse-link">browse files</span></span>
//                     <small>Accepted: JSON · Maximum 10 MB</small>
//                 </button>
//             ) : (
//                 <div className="file-card">
//                     <span className="file-icon"><File size={22} /></span>
//                     <div className="file-details"><strong>{file.name}</strong><small>{(file.size / 1024 / 1024).toFixed(2)} MB · Ready to configure</small></div>
//                     <button className="icon-button" type="button" aria-label="Remove file" disabled={disabled} onClick={onRemove}><X size={18} /></button>
//                 </div>
//             )}
//             {error && <p className="inline-error"><AlertCircle size={16} />{error}</p>}
//         </section>
//     );
// }


import {
  AlertCircle,
  ArrowRight,
  File,
  FileUp,
  X,
} from "lucide-react";

import {
  useRef,
  useState,
} from "react";

const MAX_FILE_SIZE_BYTES =
  30 * 1024 * 1024;

export default function FileDropZone({
  file,
  onSelect,
  onRemove,
  onContinue,
  error,
  disabled = false,
}) {
  const inputRef = useRef(null);

  const [dragging, setDragging] =
    useState(false);

  const [localError, setLocalError] =
    useState("");

  function validateAndSelectFile(
    selectedFile
  ) {
    setLocalError("");

    if (!selectedFile) {
      return;
    }

    const fileName =
      selectedFile.name.toLowerCase();

    if (!fileName.endsWith(".json")) {
      setLocalError(
        "Only JSON files are accepted."
      );

      return;
    }

    if (selectedFile.size === 0) {
      setLocalError(
        "The selected JSON file is empty."
      );

      return;
    }

    if (
      selectedFile.size >
      MAX_FILE_SIZE_BYTES
    ) {
      setLocalError(
        "The JSON file must be 30 MB or smaller."
      );

      return;
    }

    if (typeof onSelect !== "function") {
      setLocalError(
        "File selection is not connected correctly."
      );

      return;
    }

    onSelect(selectedFile);
  }

  function acceptFiles(fileList) {
    if (
      !fileList ||
      fileList.length === 0
    ) {
      return;
    }

    validateAndSelectFile(
      fileList[0]
    );
  }

  function handleInputChange(event) {
    acceptFiles(
      event.target.files
    );

    event.target.value = "";
  }

  function handleDragOver(event) {
    event.preventDefault();
    event.stopPropagation();

    if (!disabled) {
      setDragging(true);
    }
  }

  function handleDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();

    setDragging(false);
  }

  function handleDrop(event) {
    event.preventDefault();
    event.stopPropagation();

    setDragging(false);

    if (disabled) {
      return;
    }

    acceptFiles(
      event.dataTransfer.files
    );
  }

  function openFilePicker() {
    if (!disabled) {
      inputRef.current?.click();
    }
  }

  function handleRemove() {
    setLocalError("");

    if (
      typeof onRemove === "function"
    ) {
      onRemove();
    }
  }

  function handleContinue() {
    setLocalError("");

    if (!file) {
      setLocalError(
        "Select a JSON file before continuing."
      );

      return;
    }

    if (
      typeof onContinue !== "function"
    ) {
      setLocalError(
        "Continue action is not connected correctly."
      );

      return;
    }

    onContinue();
  }

  const displayedError =
    localError || error;

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">
            STEP 01
          </span>

          <h2>
            Upload ServiceNow export
          </h2>

          <p>
            Select a ServiceNow JSON export
            file to begin.
          </p>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".json,application/json"
        hidden
        disabled={disabled}
        onChange={handleInputChange}
      />

      {!file ? (
        <button
          type="button"
          className={
            dragging
              ? "drop-zone dragging"
              : "drop-zone"
          }
          disabled={disabled}
          onClick={openFilePicker}
          onDragEnter={handleDragOver}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <span className="upload-icon">
            <FileUp size={26} />
          </span>

          <strong>
            Drop your export file here
          </strong>

          <span>
            or{" "}
            <span className="browse-link">
              browse files
            </span>
          </span>

          <small>
            Accepted: JSON · Maximum 30 MB
          </small>
        </button>
      ) : (
        <>
          <div className="file-card">
            <span className="file-icon">
              <File size={22} />
            </span>

            <div className="file-details">
              <strong>
                {file.name}
              </strong>

              <small>
                {(
                  file.size /
                  1024 /
                  1024
                ).toFixed(2)}{" "}
                MB · Ready to configure
              </small>
            </div>

            <button
              className="icon-button"
              type="button"
              aria-label="Remove file"
              disabled={disabled}
              onClick={handleRemove}
            >
              <X size={18} />
            </button>
          </div>

          <div className="upload-actions">
            <div className="upload-ready-message">
              File validated and ready
            </div>

            <button
              type="button"
              className="primary-button continue-button"
              disabled={disabled}
              onClick={handleContinue}
            >
              Continue

              <ArrowRight size={17} />
            </button>
          </div>
        </>
      )}

      {displayedError && (
        <p
          className="inline-error"
          role="alert"
        >
          <AlertCircle size={16} />

          <span>
            {displayedError}
          </span>
        </p>
      )}
    </section>
  );
}