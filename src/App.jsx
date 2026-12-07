import { useState, useEffect } from "react";
import ColorCard from "./components/ColorCard";
import { generatePalette } from "./utils/colorUtils";

export default function App() {
  const [colors, setColors] = useState(generatePalette());

  const generate = () => setColors(generatePalette());

  useEffect(() => {
    const onKey = (e) => {
      // Skip buttons so Space doesn't trigger a button and generate twice.
      if (e.code === "Space" && e.target.tagName !== "BUTTON") {
        e.preventDefault();
        setColors(generatePalette());
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="app">
      <header className="controls">
        <h1>Color Combo</h1>
        <button onClick={generate}>Generate (space)</button>
      </header>

      <main className="palette">
        {colors.map((color) => (
          <ColorCard key={color} color={color} />
        ))}
      </main>
    </div>
  );
}