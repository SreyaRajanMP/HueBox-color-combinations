import ColorCard from "./ColorCard";
import { SaveIcon, BackIcon } from "./Icons";
import { HARMONIES } from "../utils/colorUtils";

export default function Generator({
  colors,
  locked,
  harmony,
  justSaved,
  onHarmony,
  onGenerate,
  onSave,
  onToggleLock,
  onHome,
}) {
  return (
    <section className="generator">
      <div className="topbar">
        <div className="harmonies" role="group" aria-label="Harmony">
          {Object.keys(HARMONIES).map((h) => (
            <button
              key={h}
              className="pill"
              aria-pressed={harmony === h}
              onClick={() => onHarmony(h)}
            >
              {h}
            </button>
          ))}
        </div>
        <button className="icon-btn" onClick={onSave}>
          <SaveIcon />
          <span>{justSaved ? "Saved!" : "Save"}</span>
        </button>
      </div>

      <div className="palette">
        {colors.map((color, i) => (
          <ColorCard
            key={i}
            color={color}
            isLocked={!!locked[i]}
            onToggleLock={() => onToggleLock(i)}
          />
        ))}
      </div>

      <div className="bottombar">
        <button className="home-link" onClick={onHome}>
          <BackIcon /> Home
        </button>
        <button className="pill generate" onClick={onGenerate}>
          Generate
        </button>
      </div>
    </section>
  );
}
