export type Tone = {
  bg: string;
  fg: string;
  accent: string;
};

export const tones: Record<string, Tone> = {
  kamero: { bg: "#2a1464", fg: "#f4f0ff", accent: "#d6ff3c" },
  "kamero-invites": { bg: "#4a1d8c", fg: "#f8f4ff", accent: "#f5b942" },
  "kamero-admin": { bg: "#1a1428", fg: "#f6f1ea", accent: "#c4b5fd" },
  lifesten: { bg: "#0c6e62", fg: "#f3fffc", accent: "#d6ff3c" },
  bookforsport: { bg: "#ff5c1c", fg: "#1a0a00", accent: "#1a0a00" },
  sevenstarfx: { bg: "#17150f", fg: "#f6edd4", accent: "#e7c15a" },
  moti: { bg: "#ff4d2e", fg: "#1a0500", accent: "#1a0500" },
  colleague: { bg: "#0e2f4d", fg: "#eef6ff", accent: "#8fd4ff" },
  shyama: { bg: "#5c1848", fg: "#fff0f8", accent: "#ffb3df" },
};

export function toneFor(slug: string): Tone {
  return tones[slug] ?? { bg: "#161616", fg: "#f4f1e8", accent: "#d6ff3c" };
}
