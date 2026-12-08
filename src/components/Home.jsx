import { FolderStarIcon } from "./Icons";

export default function Home({ onGenerate, onSearch, onSaved }) {
  return (
    <section className="home">
      <h1 className="logo" aria-label="HueBox">
        <span className="logo-line" aria-hidden="true">
          <span className="script">H</span>
          <span>ue</span>
        </span>
        <span className="logo-line second" aria-hidden="true">
          <span className="script">B</span>
          <span>ox</span>
        </span>
      </h1>

      <div className="home-right">
        <p className="tagline">Generate Beautiful Color Palettes</p>
        <div className="home-buttons">
          <button className="pill big" onClick={onGenerate}>
            Generate Now
          </button>
          <button className="pill big" onClick={onSearch}>
            Search
          </button>
        </div>
      </div>

      <button className="saved-link" onClick={onSaved}>
        <FolderStarIcon />
        <span>Saved</span>
      </button>
    </section>
  );
}
