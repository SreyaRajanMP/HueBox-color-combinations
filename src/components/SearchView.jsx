import { useState } from "react";
import { COLOR_NAMES } from "../utils/colorNames";
import { SearchIcon } from "./Icons";
import { parseColor, getHarmonyPalettes, readableTextColor } from "../utils/colorUtils";

export default function SearchView({ query, setQuery, searchColor, onSearch, onSave, onUse, onBack }) {
  const [error, setError] = useState("");
  const [openMenu, setOpenMenu] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const hex = parseColor(query);
    if (!hex) {
      setError("Enter a hex code like #2A9D8F, rgb(42,157,143), or a color name like teal.");
      return;
    }
    setError("");
    setOpenMenu("");
    onSearch(hex);
  };

  const copy = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setTimeout(() => setCopied(""), 1200);
    } catch {
      // clipboard may be unavailable; ignore
    }
  };

  const save = (palette) => {
    onSave(palette.colors);
    setOpenMenu("");
    setNote(palette.name);
    setTimeout(() => setNote(""), 1200);
  };

  const palettes = searchColor ? getHarmonyPalettes(searchColor) : [];

  return (
    <section className="search">
      <form className="searchbar" onSubmit={submit}>
        <input
          list="color-names"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a color: red, #2A9D8F, rgb(42,157,143)"
          aria-label="Color"
        />
        <datalist id="color-names">
          {Object.keys(COLOR_NAMES).map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
        <button type="submit" aria-label="Search">
          <SearchIcon />
        </button>
      </form>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {palettes.length === 0 ? (
        <p className="hint">Enter a color to see matching combinations.</p>
      ) : (
        <div className="results">
          {palettes.map((p) => (
            <article className="result" key={p.name}>
              <div className="result-head">
                <h2>
                  {p.name}
                  {note === p.name && <span className="note"> · Saved</span>}
                </h2>
                <button
                  className="dots"
                  aria-label={`${p.name} options`}
                  aria-expanded={openMenu === p.name}
                  onClick={() => setOpenMenu(openMenu === p.name ? "" : p.name)}
                >
                  •••
                </button>
              </div>

              {openMenu === p.name && (
                <div className="menu">
                  <button onClick={() => save(p)}>Save palette</button>
                  <button onClick={() => onUse(p.colors)}>Use in generator</button>
                </div>
              )}

              <div className="swatches">
                {p.colors.map((hex, i) => (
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
            </article>
          ))}
        </div>
      )}

      <button className="back-random" onClick={onBack}>
        Back To Random
      </button>
    </section>
  );
}
