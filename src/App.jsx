import { useState, useEffect, useCallback } from "react";
import Home from "./components/Home";
import Generator from "./components/Generator";
import SearchView from "./components/SearchView";
import SavedView from "./components/SavedView";
import { generatePalette } from "./utils/colorUtils";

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
  const [view, setView] = useState("home"); // home | generator | search | saved
  const [cameFrom, setCameFrom] = useState("home");
  const [harmony, setHarmony] = useState("mixed");
  const [colors, setColors] = useState(() => generatePalette(COUNT, "mixed"));
  const [locked, setLocked] = useState(Array(COUNT).fill(false));
  const [favorites, setFavorites] = useState(loadFavorites);
  const [query, setQuery] = useState("");
  const [searchColor, setSearchColor] = useState("");
  const [justSaved, setJustSaved] = useState(false);

  const generate = useCallback(() => {
    setColors((prev) => generatePalette(COUNT, harmony, prev, locked));
  }, [harmony, locked]);

  // Spacebar generates a new palette (generator screen only).
  useEffect(() => {
    if (view !== "generator") return;
    const onKey = (e) => {
      const tag = e.target.tagName;
      if (e.code === "Space" && !["INPUT", "SELECT", "TEXTAREA", "BUTTON"].includes(tag)) {
        e.preventDefault();
        generate();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [generate, view]);

  // Save favorites whenever they change.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // storage may be unavailable; ignore
    }
  }, [favorites]);

  const chooseHarmony = (h) => {
    setHarmony(h);
    setColors((prev) => generatePalette(COUNT, h, prev, locked));
  };

  const toggleLock = (i) =>
    setLocked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  const addFavorite = (palette) =>
    setFavorites((prev) =>
      prev.some((p) => p.join() === palette.join()) ? prev : [palette, ...prev]
    );

  const saveCurrent = () => {
    addFavorite(colors);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1200);
  };

  const removeFavorite = (i) =>
    setFavorites((prev) => prev.filter((_, idx) => idx !== i));

  // Loads a saved or searched palette into the generator.
  const loadPalette = (palette) => {
    setColors([...palette, ...generatePalette(COUNT, harmony)].slice(0, COUNT));
    setLocked(Array(COUNT).fill(false));
    setView("generator");
  };

  const openSaved = () => {
    setCameFrom(view);
    setView("saved");
  };

  return (
    <div className={`app view-${view}`}>
      {view === "home" && (
        <Home
          onGenerate={() => setView("generator")}
          onSearch={() => setView("search")}
          onSaved={openSaved}
        />
      )}

      {view === "generator" && (
        <Generator
          colors={colors}
          locked={locked}
          harmony={harmony}
          justSaved={justSaved}
          onHarmony={chooseHarmony}
          onGenerate={generate}
          onSave={saveCurrent}
          onToggleLock={toggleLock}
          onHome={() => setView("home")}
        />
      )}

      {view === "search" && (
        <SearchView
          query={query}
          setQuery={setQuery}
          searchColor={searchColor}
          onSearch={setSearchColor}
          onSave={addFavorite}
          onUse={loadPalette}
          onBack={() => setView("generator")}
        />
      )}

      {view === "saved" && (
        <SavedView
          favorites={favorites}
          onBack={() => setView(cameFrom)}
          onLoad={loadPalette}
          onRemove={removeFavorite}
        />
      )}
    </div>
  );
}
