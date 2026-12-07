import { useState } from "react";
import { COLOR_NAMES } from "../utils/colorNames";
import { parseColor } from "../utils/colorUtils";

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const hex = parseColor(text);
    if (!hex) {
      setError("Enter a hex code like #2A9D8F, rgb(42,157,143), or a color name like teal.");
      return;
    }
    setError("");
    onSearch(hex);
  };

  return (
    <form className="searchbar" onSubmit={submit}>
      <div className="search-row">
        <input
          list="color-names"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a color: teal, #2A9D8F, rgb(42,157,143)"
          aria-label="Color"
        />
        <datalist id="color-names">
          {Object.keys(COLOR_NAMES).map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
        <button type="submit">Find combinations</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}