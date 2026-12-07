export default function Favorites({ favorites, onLoad, onRemove }) {
  if (favorites.length === 0) {
    return <footer className="favorites empty">Saved palettes will appear here.</footer>;
  }

  return (
    <footer className="favorites">
      {favorites.map((palette, i) => (
        <div className="fav" key={palette.join()}>
          <button
            className="fav-strip"
            onClick={() => onLoad(palette)}
            aria-label={`Load palette ${palette.join(", ")}`}
          >
            {palette.map((c) => (
              <span key={c} style={{ background: c }} />
            ))}
          </button>
          <button
            className="fav-remove"
            onClick={() => onRemove(i)}
            aria-label="Remove palette"
          >
            ×
          </button>
        </div>
      ))}
    </footer>
  );
}