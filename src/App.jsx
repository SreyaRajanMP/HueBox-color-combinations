import { useState } from "react";
import { generatePalette } from "./utils/colorUtils";

export default function App() {
  const [colors, setColors] = useState(generatePalette());

  return (
    <div className="app">
      <header className="controls">
        <h1>Color Combo</h1>
        <button onClick={() => setColors(generatePalette())}>Generate</button>
      </header>

      <main className="palette">
        {colors.map((color) => (
          <div key={color} className="card" style={{ background: color }}>
            {color}
          </div>
        ))}
      </main>
    </div>
  );
}