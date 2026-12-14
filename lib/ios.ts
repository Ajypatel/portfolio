import type { Project } from "@/lib/content";

export const iconSrc: Record<string, string> = {
  kamero: "/os-icons/kamero.webp",
  "kamero-invites": "/os-icons/kamero-invites.webp",
  "kamero-admin": "/os-icons/kamero-admin.webp",
  lifesten: "/os-icons/lifesten.webp",
  bookforsport: "/os-icons/bookforsport.webp",
  moti: "/os-icons/moti.webp",
  sevenstarfx: "/os-icons/sevenstarfx.svg",
  colleague: "/os-icons/colleague.svg",
  shyama: "/os-icons/shyama.svg",
};

const platforms = ["Android", "iOS", "iPad", "Windows", "macOS", "Web"];

export function splitContext(context: string) {
  const parts = context.split("·").map((part) => part.trim());
  return {
    company: parts[0] ?? "",
    place: parts[1] ?? "",
    timeframe: parts.slice(2).join(" · "),
  };
}

export function yearOf(context: string) {
  return context.match(/20\d{2}/)?.[0] ?? "";
}

export function platformList(stack: string[]) {
  return stack.filter((item) => platforms.includes(item));
}

export function primaryLink(project: Project) {
  const store = project.links.find((link) => /app store|google play/i.test(link.label));
  return store ?? project.links[0] ?? null;
}

export function isStoreLink(label: string) {
  return /app store|google play/i.test(label);
}
