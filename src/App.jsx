import { useState, useEffect, useCallback } from "react";
import ColorCard from "./components/ColorCard";
import Favorites from "./components/Favorites";
import SearchBar from "./components/SearchBar";
import SchemeResults from "./components/SchemeResults";
import { generatePalette, getSchemes, HARMONIES } from "./utils/colorUtils";

const COUNT = 5;
const STORAGE_KEY = "color-combo:favorites";

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export default function App() {
  const [mode, setMode] = useState("random"); // "random" | "search"
  const [harmony, setHarmony] = useState("mixed");
  const [colors, setColors] = useState(() => generatePalette(COUNT, "mixed"));
  const [locked, setLocked] = useState(Array(COUNT).fill(false));
  const [favorites, setFavorites] = useState(loadFavorites);
  const [searchColor, setSearchColor] = useState("");

  const generate = useCallback(() => {
    setColors((prev) => generatePalette(COUNT, harmony, prev, locked));
  }, [harmony, locked]);

  // Spacebar generates a new palette (random mode only).
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target.tagName;
      if (
        mode === "random" &&
        e.code === "Space" &&
        !["INPUT", "SELECT", "TEXTAREA", "BUTTON"].includes(tag)
      ) {
        e.preventDefault();
        generate();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [generate, mode]);

  // Save favorites whenever they change.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // storage may be unavailable; ignore
    }
  }, [favorites]);

  const toggleLock = (i) =>
    setLocked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  const addFavorite = (palette) =>
    setFavorites((prev) =>
      prev.some((p) => p.join() === palette.join()) ? prev : [palette, ...prev]
    );

  // Loads a palette of any length into the generator, filling empty slots.
  // Loads a palette of any length into the generator, filling empty slots.
  const loadPalette = (palette, lockLoaded = false) => {
    const filler = generatePalette(COUNT, harmony);
    setColors([...palette, ...filler].slice(0, COUNT));

    // Only lock when at least one slot stays free to regenerate.
    const canLock = lockLoaded && palette.length < COUNT;
    setLocked(Array.from({ length: COUNT }, (_, i) => canLock && i < palette.length));

    setMode("random");
  };

  const removeFavorite = (i) =>
    setFavorites((prev) => prev.filter((_, idx) => idx !== i));

  const schemes = searchColor ? getSchemes(searchColor) : [];

  return (
    <div className="app">
      <header className="controls">
        <div><h1>HueBox</h1>
          <p className="tagline">Generate beautiful color palettes</p>
        </div>


        <div className="tabs">
          <button aria-pressed={mode === "random"} onClick={() => setMode("random")}>
            Random
          </button>
          <button aria-pressed={mode === "search"} onClick={() => setMode("search")}>
            Search by color
          </button>
        </div>

        {mode === "random" && (
          <div className="actions">
            <label>
              Harmony{" "}
              <select value={harmony} onChange={(e) => setHarmony(e.target.value)}>
                {Object.keys(HARMONIES).map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </label>
            <button onClick={generate}>Generate (space)</button>
            <button onClick={() => addFavorite(colors)}>Save palette</button>
          </div>
        )}
      </header>

      {mode === "random" ? (
        <main className="palette">
          {colors.map((color, i) => (
            <ColorCard
              key={i}
              color={color}
              isLocked={locked[i]}
              onToggleLock={() => toggleLock(i)}
            />
          ))}
        </main>
      ) : (
        <main className="search">
          <SearchBar onSearch={setSearchColor} />
          {searchColor ? (
            <SchemeResults
              schemes={schemes}
              onSave={addFavorite}
              onUse={(palette) => loadPalette(palette, true)}
            />
          ) : (
            <p className="hint">Enter a color to see matching combinations.</p>
          )}
        </main>
      )}

      <Favorites favorites={favorites} onLoad={loadPalette} onRemove={removeFavorite} />
    </div>
  );
}