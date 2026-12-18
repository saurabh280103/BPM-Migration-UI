import FileDropZone from "./components/FileDropZone";
import Header from "./components/Header";
import MigrationConfiguration from "./components/MigrationConfiguration";
import MigrationProgress from "./components/MigrationProgress";
import ProgressStepper from "./components/ProgressStepper";
import SessionSummary from "./components/SessionSummary";
import OutputAnalytics from "./components/OutputAnalytics";

import {
  MIGRATION_STATUS,
} from "./constants/migrationConstants";

import {
  useMigration,
} from "./hooks/useMigration";

export default function App() {
  const migration =
    useMigration();

  const isProcessing =
    migration.status ===
    MIGRATION_STATUS.PROCESSING;

  function renderMainContent() {
    switch (migration.status) {
      case MIGRATION_STATUS.IDLE:
      case MIGRATION_STATUS.FILE_SELECTED:
        return (
          <FileDropZone
            file={migration.file}
            selectedPlatform={migration.selectedPlatform}
            onPlatformChange={migration.setSelectedPlatform}
            error={migration.generalError}
            disabled={
              migration.status ===
              MIGRATION_STATUS.PROCESSING
            }
            onSelect={
              migration.selectFile
            }
            onRemove={
              migration.removeFile
            }
            onContinue={
              migration.openConfiguration
            }
          />
        );

      case MIGRATION_STATUS.CONFIGURING:
        return (
          <MigrationConfiguration
            file={migration.file}
            selectedPlatform={migration.selectedPlatform}
            selectedOperations={migration.selectedOperations}
            onSelectionChange={migration.setSelectedOperations}
            onBack={
              migration.backToUpload
            }
            onGenerate={
              migration.startGeneration
            }
          />
        );

      case MIGRATION_STATUS.PROCESSING:
      case MIGRATION_STATUS.COMPLETED:
        return (
          <MigrationProgress
            outputs={migration.outputs}
            selectedOperations={migration.selectedOperations}
            completedCount={
              migration.completedCount
            }
            failedCount={
              migration.failedCount
            }
            isProcessing={isProcessing}
            selectedOutputId={
              migration.selectedOutputId
            }
            onSelectOutput={
              migration.setSelectedOutputId
            }
            onCancel={
              migration.cancelGeneration
            }
            onRetry={
              migration.retryOperation
            }
            onDownload={
              migration.downloadOutput
            }
            onDownloadAll={
              migration.downloadAllOutputs
            }
            onReset={
              migration.resetMigration
            }
          />
        );

      default:
        return null;
    }
  }

  return (
    <div className="app-shell">
      <div className="page-container">
        <Header />

        <ProgressStepper
          status={migration.status}
        />

        <main className="main-layout">
          <section className="glass-card main-card">
            {migration.generalError && (
              <div
                className="error-message"
                role="alert"
              >
                {migration.generalError}
              </div>
            )}

            {renderMainContent()}
          </section>

          {/* <SessionSummary
            file={migration.file}
            status={migration.status}
            completedCount={
              migration.completedCount
            }
            failedCount={
              migration.failedCount
            }
          /> */}
        </main>

        {(
          migration.status ===
          MIGRATION_STATUS.PROCESSING ||
          migration.status ===
          MIGRATION_STATUS.COMPLETED
        ) && (
            <OutputAnalytics
              outputs={migration.outputs}
              selectedOperations={migration.selectedOperations}

            />
          )}
      </div>
    </div>
  );
}