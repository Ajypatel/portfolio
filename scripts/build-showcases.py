#!/usr/bin/env python3
"""Build portfolio showcase WebPs and the Open Graph image.

Reads official screenshots from public/projects/<slug>/source and writes
public/projects/<slug>/hero.webp. Screens in screens/app and screens/partner
become the scrollable gallery WebPs in gallery/. Kamero Admin has no
published desktop screenshot, so the script writes a logo-and-text cover to
public/projects/kamero-admin/hero.webp. Also writes public/og.png.

Lifesten sources are raw App Store UI, so they sit inside a phone bezel.
Kamero, BookForSport, and Moti store screenshots already include a device
and caption. Those are placed as cards, not inside a second phone, so the
store artwork stays intact.

Requires Pillow and Google Chrome (or Chromium).
"""

from __future__ import annotations

import io
import shutil
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
WIDTH = 1400
HEIGHT = 780

# mode "phone": raw UI inside a bezel. mode "card": official store image as-is.
PROJECTS = {
    "lifesten": "phone",
    "kamero": "card",
    "bookforsport": "card",
    "moti": "card",
}


def chrome() -> str:
    direct = Path("/opt/google/chrome/chrome")
    if direct.is_file():
        return str(direct)
    for name in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser"):
        path = shutil.which(name)
        if path:
            return path
    raise SystemExit("Google Chrome or Chromium is required to render showcases.")


def sources(slug: str) -> list[Path]:
    folder = PUBLIC / "projects" / slug / "source"
    files = sorted(p for p in folder.iterdir() if p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"})
    if len(files) < 2:
        raise SystemExit(f"{folder} needs at least two screenshots")
    return files[:3]


def stage_html(slug: str, mode: str, files: list[Path]) -> str:
    shots = []
    for index, path in enumerate(files):
        role = "mid" if index == 1 else "side"
        src = path.resolve().as_uri()
        if mode == "phone":
            shots.append(f'<div class="phone {role}"><img src="{src}" alt=""></div>')
        else:
            shots.append(f'<img class="card {role}" src="{src}" alt="">')
    # Put the middle screenshot in the center.
    if len(shots) == 3:
        shots = [shots[0], shots[1], shots[2]]
    phone_css = """
      .phone { background:#1c1712; border-radius:38px; padding:11px; box-shadow:0 28px 50px rgba(28,23,18,.18); }
      .phone img { display:block; height:560px; width:auto; border-radius:28px; }
      .phone.mid img { height:640px; }
      .phone.side { transform: translateY(36px); }
    """
    card_css = """
      .card { display:block; height:620px; width:auto; border-radius:18px; box-shadow:0 28px 50px rgba(28,23,18,.16); }
      .card.mid { height:680px; }
      .card.side { transform: translateY(28px); }
    """
    extra = phone_css if mode == "phone" else card_css
    return f"""<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  html, body {{ margin:0; overflow:hidden; }}
  body {{
    width:{WIDTH}px; height:{HEIGHT}px; box-sizing:border-box;
    display:flex; align-items:flex-end; justify-content:center; gap:28px;
    padding:36px 40px 28px;
    background:
      radial-gradient(ellipse at 0% 0%, rgba(141,76,26,.18), transparent 46%),
      radial-gradient(ellipse at 100% 100%, rgba(58,92,78,.16), transparent 48%),
      #f7f4ef;
  }}
  {extra}
</style>
</head>
<body>
  {''.join(shots)}
</body>
</html>
"""


def shoot(html: str, dest: Path, width: int, height: int) -> None:
    with tempfile.TemporaryDirectory() as tmp:
        page = Path(tmp) / "stage.html"
        page.write_text(html, encoding="utf-8")
        png = Path(tmp) / "shot.png"
        profile = Path(tmp) / "profile"
        subprocess.run(
            [
                chrome(),
                "--headless=new",
                "--disable-gpu",
                "--no-sandbox",
                "--disable-dev-shm-usage",
                "--hide-scrollbars",
                "--no-first-run",
                "--force-device-scale-factor=1",
                f"--user-data-dir={profile}",
                f"--window-size={width},{height}",
                "--virtual-time-budget=8000",
                f"--screenshot={png}",
                page.as_uri(),
            ],
            check=True,
            timeout=45,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        image = Image.open(png).convert("RGB")
        # Chrome at 2x can add a pixel of window chrome. Fit to the stage.
        image = image.resize((width, height), Image.Resampling.LANCZOS)
        dest.parent.mkdir(parents=True, exist_ok=True)
        if dest.suffix == ".webp":
            image.save(dest, "WEBP", quality=82, method=6)
        else:
            image.save(dest, "PNG", optimize=True)


def og_html() -> str:
    return """<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  html, body { margin:0; overflow:hidden; }
  body {
    width:1200px; height:630px; box-sizing:border-box;
    display:flex; flex-direction:column; justify-content:flex-end;
    padding:72px 80px;
    background:
      radial-gradient(ellipse at 0% 0%, rgba(141,76,26,.20), transparent 42%),
      radial-gradient(ellipse at 100% 80%, rgba(58,92,78,.16), transparent 46%),
      #fff;
    color:#1c1712;
    font-family: Georgia, "Times New Roman", serif;
  }
  body::before {
    content:"";
    position:absolute; inset:22px;
    pointer-events:none;
    background:
      linear-gradient(#3a5c4e,#3a5c4e) left top / 1px 28px no-repeat,
      linear-gradient(#3a5c4e,#3a5c4e) left top / 28px 1px no-repeat,
      linear-gradient(#3a5c4e,#3a5c4e) right top / 1px 28px no-repeat,
      linear-gradient(#3a5c4e,#3a5c4e) right top / 28px 1px no-repeat,
      linear-gradient(#3a5c4e,#3a5c4e) left bottom / 1px 28px no-repeat,
      linear-gradient(#3a5c4e,#3a5c4e) left bottom / 28px 1px no-repeat,
      linear-gradient(#3a5c4e,#3a5c4e) right bottom / 1px 28px no-repeat,
      linear-gradient(#3a5c4e,#3a5c4e) right bottom / 28px 1px no-repeat;
  }
  p { margin:0; letter-spacing:.16em; text-transform:uppercase; font-family:ui-monospace, Menlo, monospace; font-size:18px; color:#8d4c1a; }
  h1 { margin:.35em 0 0; font-size:84px; font-weight:600; letter-spacing:-.04em; line-height:.95; }
  h2 { margin:.45em 0 0; font-size:36px; font-weight:500; letter-spacing:-.03em; }
</style>
</head>
<body>
  <p>Ajay Piparva · Rajkot</p>
  <h1>Ajay Piparva</h1>
  <h2>Flutter developer</h2>
</body>
</html>
"""


def screen_files(folder: Path) -> list[Path]:
    if not folder.is_dir():
        return []
    return sorted(p for p in folder.iterdir() if p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"})


def save_gallery_webp(src: Path, dest: Path, limit: int = 100_000) -> tuple[int, tuple[int, int]]:
    """Write a metadata-free WebP of the full screenshot, under limit bytes."""
    image = Image.open(src).convert("RGB")
    width, height = image.size
    # Gallery frames render about 220px tall. 560px on the long edge stays sharp at 2x.
    scale = min(1.0, 560 / max(width, height))
    if scale < 1:
        image = image.resize((round(width * scale), round(height * scale)), Image.Resampling.LANCZOS)
    payload = b""
    for quality in (80, 72, 64, 56, 48, 40):
        buffer = io.BytesIO()
        image.save(buffer, "WEBP", quality=quality, method=6)
        payload = buffer.getvalue()
        if len(payload) <= limit:
            break
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(payload)
    return len(payload), image.size


def export_gallery(slug: str) -> None:
    """Turn screens/app and screens/partner into lazy-load WebPs."""
    base = PUBLIC / "projects" / slug
    gallery = base / "gallery"
    gallery.mkdir(parents=True, exist_ok=True)
    for old in gallery.glob("*.webp"):
        old.unlink()
    groups = [("app", "")]
    if (base / "screens" / "partner").is_dir():
        groups.append(("partner", "p"))
    for folder_name, prefix in groups:
        files = screen_files(base / "screens" / folder_name)
        for index, src in enumerate(files, 1):
            dest = gallery / f"{prefix}{index:02d}.webp"
            size, dimensions = save_gallery_webp(src, dest)
            print(dest.relative_to(ROOT), size, dimensions)


def admin_cover_html() -> str:
    """Branded cover. Kamero publishes no desktop-app screenshot, so this is the logo plus the card copy."""
    logo = (PUBLIC / "projects" / "kamero-admin" / "source" / "kamero-logo.webp").resolve().as_uri()
    return f"""<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  html, body {{ margin:0; overflow:hidden; }}
  body {{
    width:{WIDTH}px; height:{HEIGHT}px; box-sizing:border-box;
    padding:72px 84px;
    background:
      radial-gradient(ellipse at 0% 0%, rgba(141,76,26,.16), transparent 42%),
      radial-gradient(ellipse at 100% 100%, rgba(58,92,78,.12), transparent 46%),
      #fff;
    color:#1c1712;
    font-family: Georgia, "Times New Roman", serif;
  }}
  body::before {{
    content:"";
    position:absolute; inset:22px;
    pointer-events:none;
    background:
      linear-gradient(#3a5c4e,#3a5c4e) left top / 1px 22px no-repeat,
      linear-gradient(#3a5c4e,#3a5c4e) left top / 22px 1px no-repeat,
      linear-gradient(#3a5c4e,#3a5c4e) right top / 1px 22px no-repeat,
      linear-gradient(#3a5c4e,#3a5c4e) right top / 22px 1px no-repeat,
      linear-gradient(#3a5c4e,#3a5c4e) left bottom / 1px 22px no-repeat,
      linear-gradient(#3a5c4e,#3a5c4e) left bottom / 22px 1px no-repeat,
      linear-gradient(#3a5c4e,#3a5c4e) right bottom / 1px 22px no-repeat,
      linear-gradient(#3a5c4e,#3a5c4e) right bottom / 22px 1px no-repeat;
  }}
  img {{ display:block; width:220px; height:auto; }}
  p {{
    margin:28px 0 0;
    color:#8d4c1a;
    font-family: ui-monospace, Menlo, monospace;
    font-size:18px;
    letter-spacing:.04em;
  }}
  h1 {{ margin:10px 0 0; font-size:72px; font-weight:600; letter-spacing:-.04em; line-height:1; }}
  ul {{ margin:28px 0 0; padding:0; list-style:none; max-width:1080px; }}
  li {{
    margin:0;
    padding:12px 0 0;
    font-family: system-ui, sans-serif;
    font-size:22px;
    line-height:1.35;
  }}
  li::before {{ content:"— "; color:#8d4c1a; }}
</style>
</head>
<body>
  <img src="{logo}" alt="">
  <p>Windows and macOS · Flutter desktop · Rust FFI · SQLite · EdDSA</p>
  <h1>Kamero Admin</h1>
  <ul>
    <li>Flutter desktop app for Windows and macOS. A photographer picks one folder and each subfolder becomes an album; the upload keeps running in the background.</li>
    <li>The queue lives in SQLite on the machine, so it can pause, resume, and continue after the app is closed. Rust FFI does the native image processing and watermarks.</li>
    <li>Update checks are signed with EdDSA. The same app covers events, albums, QR sharing, Kam-Sync accounts, and a bulk download of an event into album folders.</li>
  </ul>
</body>
</html>
"""


def export_admin_cover() -> None:
    dest = PUBLIC / "projects" / "kamero-admin" / "hero.webp"
    shoot(admin_cover_html(), dest, WIDTH, HEIGHT)
    print(dest.relative_to(ROOT), dest.stat().st_size)


def main() -> None:
    export_admin_cover()
    for slug, mode in PROJECTS.items():
        files = sources(slug)
        dest = PUBLIC / "projects" / slug / "hero.webp"
        shoot(stage_html(slug, mode, files), dest, WIDTH, HEIGHT)
        print(dest.relative_to(ROOT), dest.stat().st_size)
        export_gallery(slug)
    og = PUBLIC / "og.png"
    shoot(og_html(), og, 1200, 630)
    print(og.relative_to(ROOT), og.stat().st_size)


if __name__ == "__main__":
    main()
