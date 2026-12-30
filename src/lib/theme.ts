/**
 * Colour utilities for the per-case-study theming system.
 *
 * Any surface colour (header band, hub thumbnail, hub info panel) can be
 * light or dark; components call isDark() and flip their foreground
 * automatically, so new colours need no extra flags.
 */

/** Parse #rgb / #rrggbb into [r, g, b] 0–255. */
function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace("#", "").trim();
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** WCAG relative luminance, 0 (black) – 1 (white). */
export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** True when light text should sit on this background. */
export function isDark(hex: string): boolean {
  return luminance(hex) < 0.45;
}
