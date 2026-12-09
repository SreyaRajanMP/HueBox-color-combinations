# HueBox

Generate beautiful color palettes.

![HueBox landing screen](./Screenshots/Landing.png)
![HueBox generator screen](./Screenshots/Generation.png)
![HueBox search screen](./Screenshots/Search.png)
![HueBox saved screen](./Screenshots/Saved.png)

**Live demo:** <https://hue-box-color-combinations.vercel.app>

## Features
- Generate 5-color palettes with a button or the spacebar
- Four harmony modes: analogous, complementary, triadic, mixed
- Lock colors you like and regenerate the rest
- Click any color to copy its hex code
- Search by color (name, hex, rgb or hsl) to see matching palettes
- Save favorite palettes in the browser and manage them on the Saved screen

## Tech stack
React, Vite, Vitest, plain CSS. Fonts: MonteCarlo and Roboto (Google Fonts).

## Run locally
```bash
git clone https://github.com/<SreyaRajanMP>/<HueBox-color-combinations>.git
cd <HueBox-color-combinations>
npm install
npm run dev
```

## Scripts
- `npm run dev` starts the dev server
- `npm test` runs the unit tests
- `npm run build` creates a production build in `dist/`

## Project structure
```
src/
├── App.jsx                  screen switching and shared state
├── components/
│   ├── Home.jsx             landing screen
│   ├── Generator.jsx        harmony buttons, palette, Generate and Save
│   ├── ColorCard.jsx        one color: hex, copy, lock
│   ├── SearchView.jsx       search bar and harmony results
│   ├── SavedView.jsx        saved palettes with delete
│   └── Icons.jsx            SVG icons
└── utils/
    ├── colorUtils.js        color generation and parsing
    └── colorNames.js        CSS color name lookup
```

## Authors
Sreya Rajan MP