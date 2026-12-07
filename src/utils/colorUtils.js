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

export function generatePalette(count = 5) {
  const base = rand(0, 359);
  const offsets = [0, 30, 180, 210, 60];
  return Array.from({ length: count }, (_, i) =>
    hslToHex((base + offsets[i % offsets.length]) % 360, rand(50, 80), rand(38, 72))
  );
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