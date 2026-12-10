import { useEffect, useState } from "react";

function AccordionItem({ id, title, isOpen, onToggle, children }) {
  return (
    <section className="acc-item">
      <button
        className="acc-trigger"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        id={`${id}-trigger`}
        type="button"
      >
        <span className="acc-title">{title}</span>
        <span className="acc-caret">{isOpen ? "▾" : "▸"}</span>
      </button>

      <div
        className={`acc-panel ${isOpen ? "is-open" : ""}`}
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-trigger`}
      >
        <div className="acc-inner">{children}</div>
      </div>
    </section>
  );
}

const SECTIONS = ["overview", "features", "technical", "origin"];

export default function ProjectModal({ project, onClose }) {
  // Remount (via key in App) resets this state for each project.
  const [open, setOpen] = useState({ overview: true });

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const toggle = (id) => setOpen((curr) => ({ ...curr, [id]: !curr[id] }));

  const titles = {
    overview: "Overview",
    features: "What it does",
    technical: "Behind the scenes",
    origin: "The backstory",
  };

  const render = (key) => {
    const v = project[key];
    if (key === "features") {
      return (
        <ul className="modal-list">
          {v.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      );
    }
    const paras = Array.isArray(v) ? v : [v];
    return paras.map((p) => (
      <p key={p} className="modal-text">
        {p}
      </p>
    ));
  };

  return (
    <div className="modal-backdrop" onMouseDown={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-top">
          <div>
            <h3 className="modal-title" id="modal-title">
              {project.title}
            </h3>
            <span className={`status status-${project.status === "Live" ? "live" : "dev"}`}>
              {project.status}
            </span>
          </div>

          <button className="modal-close" onClick={onClose} aria-label="Close" autoFocus>
            ✕
          </button>
        </div>

        <ul className="stack stack-modal" aria-label="Built with">
          <li className="stack-label">Built with</li>
          {project.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        {(project.repoUrl || project.liveUrl) && (
          <div className="modal-links">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                Live demo ↗
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer">
                View code ↗
              </a>
            )}
          </div>
        )}

        <div className="modal-accordion">
          {SECTIONS.filter((k) => project[k]?.length).map((k) => (
            <AccordionItem
              key={k}
              id={k}
              title={titles[k]}
              isOpen={!!open[k]}
              onToggle={() => toggle(k)}
            >
              {render(k)}
            </AccordionItem>
          ))}
        </div>
      </div>
    </div>
  );
}
