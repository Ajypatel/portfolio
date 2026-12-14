import { toneFor } from "@/lib/theme";

const icons: Record<string, string> = {
  "kamero-invites": "/projects/kamero-invites/icon.webp",
  "kamero-admin": "/projects/kamero-admin/icon.webp",
};

function mark(name: string) {
  const parts = name.replace(/[^A-Za-z0-9 ]/g, " ").split(" ").filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2);
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function Glyph({ slug, name, size = 64 }: { slug: string; name: string; size?: number }) {
  const icon = icons[slug];
  if (icon) {
    return <img className="glyph-pic" src={icon} alt="" width={size} height={size} decoding="async" />;
  }
  const tone = toneFor(slug);
  return (
    <span className="glyph" style={{ background: tone.bg, color: tone.fg }} aria-hidden="true">
      {mark(name)}
    </span>
  );
}
