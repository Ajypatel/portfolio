const STORAGE_KEY = "color-scheme";

export function getSystemScheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function getRenderedScheme(): "light" | "dark" {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  const content = meta?.content;
  if (content === "light" || content === "dark") return content;
  return getSystemScheme();
}

export function applyStoredScheme(value: string | null): void {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) return;
  meta.content = value === "light" || value === "dark" ? value : "light dark";
}

export function toggleColorScheme(): "light" | "dark" {
  const current = getRenderedScheme();
  const target: "light" | "dark" = current === "dark" ? "light" : "dark";
  const system = getSystemScheme();

  try {
    if (target === system) {
      localStorage.removeItem(STORAGE_KEY);
      applyStoredScheme(null);
    } else {
      localStorage.setItem(STORAGE_KEY, target);
      applyStoredScheme(target);
    }
  } catch {
    applyStoredScheme(target);
  }

  return target;
}

export function syncColorSchemeFromStorage(): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      applyStoredScheme(event.newValue);
    }
  };
  window.addEventListener("storage", onStorage);
  return () => window.removeEventListener("storage", onStorage);
}
