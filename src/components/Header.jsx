import { Workflow } from "lucide-react";

export default function Header() {
  return (
    <header className="app-header">
      <a className="brand" href="#" aria-label="Migration Studio home">
        <span className="brand-mark"><Workflow size={22} /></span>
        <span>BPMN Migration <strong>Studio</strong></span>
      </a>
      <span className="header-pill"><span className="status-dot" /> Local workspace</span>
    </header>
  );
}
