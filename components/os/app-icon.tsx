import { iconSrc } from "@/lib/ios";

export function AppIcon({ id, label }: { id: string; label: string }) {
  const src = iconSrc[id];
  if (src) {
    return (
      <span className="squircle">
        <img src={src} alt="" width={128} height={128} />
      </span>
    );
  }
  return (
    <span className={`squircle system system-${id}`} aria-hidden="true">
      <SystemGlyph id={id} label={label} />
    </span>
  );
}

function SystemGlyph({ id }: { id: string; label: string }) {
  if (id === "experience") {
    return (
      <svg viewBox="0 0 64 64">
        <rect width="64" height="64" fill="#3a3a3c" />
        <rect x="16" y="22" width="32" height="24" rx="3" fill="none" stroke="#fff" strokeWidth="2.4" />
        <path d="M26 22v-3.2A3.2 3.2 0 0 1 29.2 15.6h5.6A3.2 3.2 0 0 1 38 18.8V22" stroke="#fff" strokeWidth="2.4" fill="none" />
      </svg>
    );
  }
  if (id === "skills") {
    return (
      <svg viewBox="0 0 64 64">
        <rect width="64" height="64" fill="#5e5ce6" />
        <path d="M32 12l5 11 12 1.4-9 8 2.4 12L32 38.2 21.6 44.4 24 32.4l-9-8L27 23l5-11z" fill="#fff" />
      </svg>
    );
  }
  if (id === "contact") {
    return (
      <svg viewBox="0 0 64 64">
        <rect width="64" height="64" fill="#0a84ff" />
        <rect x="14" y="20" width="36" height="26" rx="4" fill="#fff" />
        <path d="M16 22l16 12L48 22" stroke="#0a84ff" strokeWidth="2.4" fill="none" />
      </svg>
    );
  }
  if (id === "about") {
    return (
      <svg viewBox="0 0 64 64">
        <rect width="64" height="64" fill="#f7ce46" />
        <path d="M18 16h22l8 8v24a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V20a4 4 0 0 1 4-4z" fill="#fff" />
        <path d="M38 16v8h8" fill="#f3e2a0" />
        <path d="M22 34h20M22 40h14" stroke="#d4a017" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64">
      <rect width="64" height="64" fill="#8e8e93" />
      <path d="M18 22h28M18 32h28M18 42h18" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
