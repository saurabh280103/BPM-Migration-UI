import {
  AlertCircle,
  ArrowRight,
  File,
  FileUp,
  X,
} from "lucide-react";
import PlatformIdentity from "./PlatformIdentity";
import {
  useRef,
  useState,
} from "react";

const MAX_FILE_SIZE_BYTES =
  40 * 1024 * 1024;

const PLATFORM_OPTIONS = [
  {
    value: "auto",
    label: "Auto Detect",
  },
  {
    value: "servicenow",
    label: "ServiceNow",
  },
  {
    value: "pega",
    label: "Pega",
  },
  // {
  //   value: "camunda",
  //   label: "Camunda",
  // },
  // {
  //   value: "dmn",
  //   label: "DMN",
  // },
];

export default function FileDropZone({
  file,
  onSelect,
  onRemove,
  onContinue,
  selectedPlatform = "auto",
  onPlatformChange,
  error,
  disabled = false,
}) {
  const inputRef = useRef(null);

  const [dragging, setDragging] =
    useState(false);

  const [localError, setLocalError] =
    useState("");

  // const [selectedPlatform, setSelectedPlatform] =
  //   useState("auto");

  function handlePlatformChange(event) {
    const platform = event.target.value;

    // setSelectedPlatform(platform);

    if (typeof onPlatformChange === "function") {
      onPlatformChange(platform);
    }
  }

  function validateAndSelectFile(selectedFile) {
    setLocalError("");

    if (!selectedFile) {
      return;
    }

    const fileName =
      selectedFile.name.toLowerCase();

    if (!fileName.endsWith(".xml")) {
      setLocalError(
        "Only XML files are accepted."
      );
      return;
    }

    if (selectedFile.size === 0) {
      setLocalError(
        "The selected XML file is empty."
      );
      return;
    }

    if (
      selectedFile.size >
      MAX_FILE_SIZE_BYTES
    ) {
      setLocalError(
        "The XML file must be 40 MB or smaller."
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

    validateAndSelectFile(fileList[0]);
  }

  function handleInputChange(event) {
    acceptFiles(event.target.files);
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

    acceptFiles(event.dataTransfer.files);
  }

  function openFilePicker() {
    if (!disabled) {
      inputRef.current?.click();
    }
  }

  function handleRemove() {
    setLocalError("");

    if (typeof onRemove === "function") {
      onRemove();
    }
  }

  function handleContinue() {
    setLocalError("");

    if (!file) {
      setLocalError(
        "Select an XML file before continuing."
      );
      return;
    }

    if (typeof onContinue !== "function") {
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
            Upload Process XML
          </h2>

          <p>
            Select your source platform and
            upload an XML export file.
          </p>
        </div>
      </div>

      {/* Platform Selection */}

   <div className="platform-selection">

  <h3 className="platform-selection-heading">
    {selectedPlatform === "auto" ? (
      "Select Source Platform"
    ) : (
      <PlatformIdentity
        platform={selectedPlatform}
      />
    )}
  </h3>

  <p>
    Choose the platform from which
    your XML file was exported.
  </p>

        <div className="platform-options">

          {PLATFORM_OPTIONS.map((platform) => (

            <label
              key={platform.value}
              className={
                selectedPlatform === platform.value
                  ? "platform-option selected"
                  : "platform-option"
              }
            >

              <input
                type="radio"
                name="sourcePlatform"
                value={platform.value}
                checked={
                  selectedPlatform === platform.value
                }
                onChange={handlePlatformChange}
                disabled={disabled}
              />

              <span>
                {platform.label}
              </span>

            </label>

          ))}

        </div>

      </div>

      {/* File Input */}

      <input
        ref={inputRef}
        type="file"
        accept=".xml,application/xml,text/xml"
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
            Drop your XML file here
          </strong>

          <span>
            or{" "}
            <span className="browse-link">
              browse files
            </span>
          </span>

          <small>
            Accepted: XML · Maximum 40 MB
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