import { COLOR_NAMES } from "./colorNames";

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export function hslToHex(h, s, l) {
  l /= 100;
  const a = (s * Math.min(l, 1 - l)) / 100;
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const c = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * c).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

// Hue offsets (in degrees) for each harmony rule.
export const HARMONIES = {
  analogous: [0, 25, 50, -25, -50],
  complementary: [0, 15, 180, 195, 165],
  triadic: [0, 120, 240, 20, 140],
  mixed: [0, 30, 180, 210, 60],
};

// Locked positions keep their current color; the rest are regenerated.
export function generatePalette(count = 5, harmony = "mixed", current = [], locked = []) {
  const offsets = HARMONIES[harmony] || HARMONIES.mixed;
  const base = rand(0, 359);

  return Array.from({ length: count }, (_, i) => {
    if (locked[i] && current[i]) return current[i];
    const hue = (base + offsets[i % offsets.length] + rand(-8, 8) + 360) % 360;
    return hslToHex(hue, rand(50, 80), rand(38, 72));
  });
}

export function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

// Returns black or white, whichever is more readable on the given background.
export function readableTextColor(hex) {
  const { r, g, b } = hexToRgb(hex);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 150 ? "#111111" : "#FFFFFF";
}

export function rgbToHex(r, g, b) {
  return (
    "#" +
    [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase()
  );
}

export function hexToHsl(hex) {
  const { r, g, b } = hexToRgb(hex);
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  const d = max - min;
  let h = 0, s = 0;

  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

// Accepts a color name, hex (#abc or #aabbcc), rgb(...) or hsl(...). Returns "#RRGGBB" or null.
export function parseColor(input) {
  const text = input.trim().toLowerCase();
  if (!text) return null;

  if (Object.hasOwn(COLOR_NAMES, text)) return COLOR_NAMES[text];

  let m = text.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/);
  if (m) {
    let h = m[1];
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    return `#${h.toUpperCase()}`;
  }

  m = text.match(/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/);
  if (m) {
    const [r, g, b] = m.slice(1).map(Number);
    return r <= 255 && g <= 255 && b <= 255 ? rgbToHex(r, g, b) : null;
  }

  m = text.match(/^hsl\(\s*(\d{1,3})\s*,\s*(\d{1,3})%?\s*,\s*(\d{1,3})%?\s*\)$/);
  if (m) {
    const [h, s, l] = m.slice(1).map(Number);
    return h <= 360 && s <= 100 && l <= 100 ? hslToHex(h % 360, s, l) : null;
  }

  return null;
}

// Blends a color toward a target channel value (255 = white, 0 = black).
function mix(hex, target, amount) {
  const { r, g, b } = hexToRgb(hex);
  const m = (a) => Math.round(a + (target - a) * amount);
  return rgbToHex(m(r), m(g), m(b));
}

// Returns every color scheme built around the given color.
// The typed color is always the first swatch in each row.
export function getSchemes(hex) {
  const base = hex.toUpperCase();
  const { h, s, l } = hexToHsl(base);

  // Grays have no hue, so rotating does nothing. Use a blue accent instead.
  const isGray = s < 8;
  const hue = isGray ? 210 : h;
  const sat = isGray ? 60 : s;

  const rotate = (deg) =>
    deg === 0 ? base : hslToHex((hue + deg + 360) % 360, sat, l);
  const light = (delta) => hslToHex(h, s, Math.min(95, Math.max(5, l + delta)));
  const byHue = (name, offsets) => ({ name, colors: offsets.map(rotate) });

  return [
    { name: "Monochromatic", colors: [base, light(-25), light(-12), light(12), light(25)] },
    byHue("Analogous", [0, -30, 30]),
    byHue("Complementary", [0, 180]),
    byHue("Split-complementary", [0, 150, 210]),
    byHue("Triadic", [0, 120, 240]),
    byHue("Tetradic", [0, 60, 180, 240]),
    byHue("Square", [0, 90, 180, 270]),
    {
      name: "Shades and tints",
      colors: [base, mix(base, 255, 0.3), mix(base, 255, 0.6), mix(base, 0, 0.3), mix(base, 0, 0.6)],
    },
  ];
}

const LIGHTNESS_STEPS = [0, 6, -6, 10, -10];

// Builds one 5-color palette per harmony around the typed color.
export function getHarmonyPalettes(hex) {
  const base = hex.toUpperCase();
  const { h, s, l } = hexToHsl(base);
  const isGray = s < 8; // grays have no hue, so use a blue accent
  const hue = isGray ? 210 : h;
  const sat = isGray ? 60 : s;

  return Object.entries(HARMONIES).map(([name, offsets]) => {
    const colors = offsets
      .map((deg, i) => ({ deg, step: LIGHTNESS_STEPS[i % LIGHTNESS_STEPS.length] }))
      .sort((a, b) => a.deg - b.deg)
      .map(({ deg, step }) =>
        deg === 0
          ? base
          : hslToHex((hue + deg + 360) % 360, sat, Math.min(90, Math.max(10, l + step)))
      );
    return { name, colors };
  });
}