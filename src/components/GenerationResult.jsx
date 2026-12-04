import { Download, FileCheck2, RotateCcw } from "lucide-react";

export default function GenerationResult({ result, onDownload, onReset }) {
  // Guard before reading any property: result may be null or undefined.
  if (!result || !(result.blob instanceof Blob)) return null;

  return (
    <section className="panel result-panel">
      <div className="result-symbol"><FileCheck2 size={28}/></div>
      <span className="eyebrow success-text">MIGRATION COMPLETE</span>
      <h2>Your BPMN file is ready</h2>
      <p className="result-filename">{result?.fileName || "generated-migration.bpmn"}</p>
      <div className="result-meta"><span>Response Checked</span><span>·</span><span>BPMN XML</span></div>
      <div className="button-row centered"><button className="button primary" onClick={onDownload}><Download size={17}/> Download BPMN</button>
        <button className="button secondary" onClick={onReset}><RotateCcw size={17}/> New migration</button></div>
    </section>
  );
}
