import { useState } from "react";
import { readableTextColor } from "../utils/colorUtils";

export default function ColorCard({ color, isLocked, onToggleLock }) {
  const [copied, setCopied] = useState(false);
  const textColor = readableTextColor(color);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(color);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // clipboard may be unavailable; ignore
    }
  };

  return (
    <div className="card" style={{ background: color }}>
      <button className="hex" onClick={copy} style={{ color: textColor }}>
        {copied ? "Copied" : color}
      </button>
      <button
        className="lock"
        onClick={onToggleLock}
        aria-pressed={isLocked}
        style={{ color: textColor, borderColor: textColor }}
      >
        {isLocked ? "Locked" : "Lock"}
      </button>
    </div>
  );
}