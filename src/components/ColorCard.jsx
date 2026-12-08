import { useState } from "react";
import { readableTextColor } from "../utils/colorUtils";
import { LockIcon, UnlockIcon } from "./Icons";

export default function ColorCard({ color, isLocked, onToggleLock }) {
  const [copied, setCopied] = useState(false);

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
      <button
        className="lock"
        onClick={onToggleLock}
        aria-pressed={isLocked}
        aria-label={isLocked ? "Unlock color" : "Lock color"}
      >
        {isLocked ? <LockIcon /> : <UnlockIcon />}
      </button>
      <button className="hex" onClick={copy} style={{ color: readableTextColor(color) }}>
        {copied ? "Copied" : color}
      </button>
    </div>
  );
}
