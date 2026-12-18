export type Tone = {
  bg: string;
  fg: string;
  accent: string;
  soft: string;
};

export const tones: Record<string, Tone> = {
  kamero: { bg: "#261359", fg: "#f5f2ff", accent: "#f5b942", soft: "#3a2080" },
  "kamero-invites": { bg: "#3b156e", fg: "#f8f4ff", accent: "#f5b942", soft: "#57219e" },
  "kamero-admin": { bg: "#171326", fg: "#f6f1ea", accent: "#b89eff", soft: "#27203f" },
  lifesten: { bg: "#0e2944", fg: "#f4f8fc", accent: "#ff8c24", soft: "#163b60" },
  bookforsport: { bg: "#0a4a18", fg: "#f1fbf3", accent: "#65f07d", soft: "#106623" },
  sevenstarfx: { bg: "#16140e", fg: "#f6edd4", accent: "#e7c15a", soft: "#242016" },
  moti: { bg: "#c83218", fg: "#fff7f4", accent: "#ffd166", soft: "#e04024" },
  colleague: { bg: "#11223d", fg: "#eef5ff", accent: "#7dd3fc", soft: "#193259" },
  shyama: { bg: "#421134", fg: "#fff2f9", accent: "#f9a8d4", soft: "#5c1a49" },
};

export function toneFor(slug: string): Tone {
  return tones[slug] ?? { bg: "#161616", fg: "#f4f1e8", accent: "#d6ff3c", soft: "#232323" };
}
