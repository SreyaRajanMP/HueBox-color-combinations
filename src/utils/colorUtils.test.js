import { describe, it, expect } from "vitest";
import {
  hslToHex,
  generatePalette,
  readableTextColor,
  parseColor,
  getHarmonyPalettes,
} from "./colorUtils";

describe("colorUtils", () => {
  it("converts HSL to HEX", () => {
    expect(hslToHex(0, 100, 50)).toBe("#FF0000");
    expect(hslToHex(120, 100, 50)).toBe("#00FF00");
  });

  it("generates the requested number of valid hex colors", () => {
    const palette = generatePalette(5, "triadic");
    expect(palette).toHaveLength(5);
    palette.forEach((c) => expect(c).toMatch(/^#[0-9A-F]{6}$/));
  });

  it("keeps locked colors", () => {
    const current = ["#111111", "#222222", "#333333", "#444444", "#555555"];
    const next = generatePalette(5, "mixed", current, [true, false, true, false, false]);
    expect(next[0]).toBe("#111111");
    expect(next[2]).toBe("#333333");
  });

  it("picks a readable text color", () => {
    expect(readableTextColor("#000000")).toBe("#FFFFFF");
    expect(readableTextColor("#FFFFFF")).toBe("#111111");
  });

  it("parses names, hex and rgb input", () => {
    expect(parseColor("teal")).toBe("#008080");
    expect(parseColor("#fa0")).toBe("#FFAA00");
    expect(parseColor("rgb(42,157,143)")).toBe("#2A9D8F");
    expect(parseColor("xyz")).toBeNull();
  });

  it("builds 4 harmony palettes that include the typed color", () => {
    const palettes = getHarmonyPalettes("#FF0000");
    expect(palettes.map((p) => p.name)).toEqual([
      "analogous",
      "complementary",
      "triadic",
      "mixed",
    ]);
    palettes.forEach((p) => {
      expect(p.colors).toHaveLength(5);
      expect(p.colors).toContain("#FF0000");
    });
  });
});