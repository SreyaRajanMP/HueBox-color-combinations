import { BackIcon, TrashIcon } from "./Icons";
import { readableTextColor } from "../utils/colorUtils";

export default function SavedView({ favorites, onBack, onLoad, onRemove }) {
  return (
    <section className="saved">
      <button className="back-title" onClick={onBack}>
        <BackIcon />
        <span>SAVED</span>
      </button>

      {favorites.length === 0 ? (
        <p className="empty">No saved palettes yet.</p>
      ) : (
        <ul className="saved-list">
          {favorites.map((palette, i) => (
            <li className="saved-row" key={palette.join()}>
              <button
                className="saved-strip"
                onClick={() => onLoad(palette)}
                aria-label={`Open palette ${palette.join(", ")}`}
              >
                {palette.map((c, j) => (
                  <span key={j} style={{ background: c, color: readableTextColor(c) }}>
                    {c}
                  </span>
                ))}
              </button>
              <button className="delete" onClick={() => onRemove(i)} aria-label="Delete palette">
                <TrashIcon />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
