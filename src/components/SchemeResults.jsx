import { useState } from "react";
import { readableTextColor } from "../utils/colorUtils";

export default function SchemeResults({ schemes, onSave, onUse }) {
  const [copied, setCopied] = useState("");

  const copy = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setTimeout(() => setCopied(""), 1200);
    } catch {
      // clipboard may be unavailable; ignore
    }
  };

  return (
    <div className="schemes">
      {schemes.map((scheme) => (
        <section className="scheme" key={scheme.name}>
          <div className="scheme-head">
            <h2>{scheme.name}</h2>
            <div className="scheme-actions">
              <button onClick={() => onUse(scheme.colors)}>Use in generator</button>
              <button onClick={() => onSave(scheme.colors)}>Save</button>
            </div>
          </div>
          <div className="swatches">
            {scheme.colors.map((hex, i) => (
              <button
                key={i}
                className="swatch"
                style={{ background: hex, color: readableTextColor(hex) }}
                onClick={() => copy(hex)}
              >
                {copied === hex ? "Copied" : hex}
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}