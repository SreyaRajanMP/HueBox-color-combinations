import { useState, useEffect, useCallback } from "react";
import ColorCard from "./components/ColorCard";
import { generatePalette, HARMONIES } from "./utils/colorUtils";

const COUNT = 5;

export default function App() {
  const [harmony, setHarmony] = useState("mixed");
  const [colors, setColors] = useState(() => generatePalette(COUNT, "mixed"));
  const [locked, setLocked] = useState(Array(COUNT).fill(false));

  const generate = useCallback(() => {
    setColors((prev) => generatePalette(COUNT, harmony, prev, locked));
  }, [harmony, locked]);

  // Spacebar generates a new palette.
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target.tagName;
      if (e.code === "Space" && !["INPUT", "SELECT", "TEXTAREA", "BUTTON"].includes(tag)) {
        e.preventDefault();
        generate();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [generate]);

  const toggleLock = (i) =>
    setLocked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  return (
    <div className="app">
      <header className="controls">
        <h1>Color Combo</h1>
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
        </div>
      </header>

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
    </div>
  );
}