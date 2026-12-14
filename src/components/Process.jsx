import { useState } from "react";
import { steps } from "../content.js";
import { Label } from "./ui.jsx";

export default function Process() {
  const [active, setActive] = useState(0);
  return (
    <section id="process" className="section-wrap process-section">
      <div className="process-intro">
        <Label>How we work</Label>
        <h2 className="section-heading">
          A considered approach.
          <br />
          <span>From introduction to collaboration.</span>
        </h2>
        <p>
          Every opportunity is different. Our process is designed to create
          clarity, encourage informed decisions and build a strong foundation
          for professional engagement.
        </p>
      </div>
      <div className="process-grid">
        {steps.map(([title, desc], i) => (
          <button
            type="button"
            key={title}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            aria-pressed={active === i}
            className={`process-card ${active === i ? "selected" : ""}`}
          >
            <span className="process-number"> STEP {i + 1} </span>
            <span className="process-symbol">{["⌕", "◇", "↗", "＋"][i]}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
            <span className="process-rule" />
          </button>
        ))}
      </div>
    </section>
  );
}
