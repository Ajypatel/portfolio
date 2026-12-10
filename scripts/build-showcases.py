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


FONTS = ROOT / "node_modules" / "@fontsource"
SERIF = (FONTS / "fraunces" / "files" / "fraunces-latin-600-normal.woff2").resolve().as_uri()
MONO = (FONTS / "ibm-plex-mono" / "files" / "ibm-plex-mono-latin-500-normal.woff2").resolve().as_uri()

# Gallery files only. Each list is real store art, chosen so the cover shows
# different parts of the product rather than three copies of one screen.
COVERS = {
    "kamero": {
        "name": "Kamero",
        "kicker": "AI event photo sharing",
        "wash": "rgba(108, 58, 168, .18)",
        "files": ["01.webp", "02.webp", "03.webp", "04.webp", "06.webp"],
        "logo": PUBLIC / "projects" / "kamero-admin" / "source" / "kamero-logo.webp",
    },
    "lifesten": {
        "name": "Lifesten Health",
        "kicker": "Health and social wellness",
        "wash": "rgba(36, 112, 186, .16)",
        "files": ["01.webp", "03.webp", "05.webp", "06.webp", "07.webp"],
        "logo": None,
    },
    "bookforsport": {
        "name": "BookFor<br>Sport",
        "kicker": "Sports venue booking",
        "wash": "rgba(16, 122, 64, .16)",
        "files": ["02.webp", "03.webp", "05.webp", "p01.webp", "p02.webp"],
        "logo": None,
    },
    "moti": {
        "name": "Moti",
        "kicker": "Rides and deliveries",
        "wash": "rgba(204, 54, 36, .16)",
        "files": ["02.webp", "03.webp", "04.webp", "05.webp", "08.webp"],
        "logo": None,
    },
}


def cover_html(slug: str) -> str:
    spec = COVERS[slug]
    shots = []
    for name in spec["files"]:
        path = PUBLIC / "projects" / slug / "gallery" / name
        if not path.is_file():
            raise SystemExit(f"missing gallery shot {path}")
        shots.append(f'<img src="{path.resolve().as_uri()}" alt="">')
    logo = ""
    if spec["logo"]:
        logo = f'<img class="logo" src="{spec["logo"].resolve().as_uri()}" alt="">'
    return f"""<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @font-face {{
    font-family: Fraunces;
    src: url("{SERIF}") format("woff2");
    font-weight: 600;
  }}
  @font-face {{
    font-family: "IBM Plex Mono";
    src: url("{MONO}") format("woff2");
    font-weight: 500;
  }}
  html, body {{ margin:0; overflow:hidden; }}
  body {{
    width:{WIDTH}px; height:{HEIGHT}px; box-sizing:border-box;
    position:relative;
    background:
      radial-gradient(ellipse at 0% 0%, {spec["wash"]}, transparent 46%),
      radial-gradient(ellipse at 100% 110%, rgba(141,76,26,.10), transparent 42%),
      #f6f3ee;
    color:#1c1712;
  }}
  .marks {{
    position:absolute; inset:16px; pointer-events:none; z-index:6;
    background:
      linear-gradient(#8d4c1a,#8d4c1a) left top / 1px 14px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) left top / 14px 1px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) right top / 1px 14px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) right top / 14px 1px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) left bottom / 1px 14px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) left bottom / 14px 1px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) right bottom / 1px 14px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) right bottom / 14px 1px no-repeat;
  }}
  .identity {{
    position:absolute; z-index:8; left:40px; top:0; bottom:0; width:280px;
    display:flex; flex-direction:column; justify-content:flex-end;
    padding:0 0 52px;
  }}
  .logo {{ width:78px; height:auto; margin:0 0 18px; }}
  .kicker {{
    margin:0;
    color:#8d4c1a;
    font-family:"IBM Plex Mono", ui-monospace, monospace;
    font-size:15px;
    font-weight:500;
    letter-spacing:.12em;
    text-transform:uppercase;
  }}
  h1 {{
    margin:8px 0 0;
    font-family:Fraunces, Georgia, serif;
    font-size:46px;
    max-width:260px;
    font-weight:600;
    letter-spacing:-.04em;
    line-height:.95;
  }}
  .rule {{
    width:42px; height:1px; margin-top:16px; background:#8d4c1a;
  }}
  .fan {{ position:absolute; left:310px; top:0; width:1060px; height:{HEIGHT}px; }}
  .fan img {{
    position:absolute; bottom:26px; height:500px; width:auto;
    border-radius:16px;
    box-shadow:0 24px 40px rgba(28,23,18,.18);
    transform-origin:50% 100%;
  }}
  .fan img:nth-child(1) {{ left:18px; height:450px; transform:rotate(-5deg); z-index:1; }}
  .fan img:nth-child(2) {{ left:175px; height:500px; transform:rotate(-2.5deg); z-index:2; }}
  .fan img:nth-child(3) {{ left:330px; height:580px; bottom:42px; z-index:4; }}
  .fan img:nth-child(4) {{ left:500px; height:500px; transform:rotate(2.5deg); z-index:3; }}
  .fan img:nth-child(5) {{ left:650px; height:450px; transform:rotate(5deg); z-index:2; }}
</style>
</head>
<body>
  <div class="marks"></div>
  <div class="identity">
    {logo}
    <p class="kicker">{spec["kicker"]}</p>
    <h1>{spec["name"]}</h1>
    <div class="rule"></div>
  </div>
  <div class="fan">{''.join(shots)}</div>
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
            save_under(image, dest, 200_000)
        else:
            image.save(dest, "PNG", optimize=True)


def save_under(image: Image.Image, dest: Path, limit: int) -> int:
    payload = b""
    for quality in (82, 74, 66, 58, 50, 42):
        buffer = io.BytesIO()
        image.save(buffer, "WEBP", quality=quality, method=6)
        payload = buffer.getvalue()
        if len(payload) <= limit:
            break
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(payload)
    return len(payload)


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
    """Logo cover. Kamero publishes no desktop-app screenshot, so there is no UI."""
    logo = (PUBLIC / "projects" / "kamero-admin" / "source" / "kamero-logo.webp").resolve().as_uri()
    return f"""<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @font-face {{
    font-family: Fraunces;
    src: url("{SERIF}") format("woff2");
    font-weight: 600;
  }}
  @font-face {{
    font-family: "IBM Plex Mono";
    src: url("{MONO}") format("woff2");
    font-weight: 500;
  }}
  html, body {{ margin:0; overflow:hidden; }}
  body {{
    width:{WIDTH}px; height:{HEIGHT}px; box-sizing:border-box;
    position:relative;
    display:flex; align-items:center;
    padding:0 0 0 140px;
    background:
      radial-gradient(ellipse at 0% 0%, rgba(108,58,168,.16), transparent 42%),
      radial-gradient(ellipse at 100% 100%, rgba(141,76,26,.12), transparent 46%),
      #f6f3ee;
    color:#1c1712;
  }}
  .marks {{
    position:absolute; inset:16px; pointer-events:none;
    background:
      linear-gradient(#8d4c1a,#8d4c1a) left top / 1px 14px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) left top / 14px 1px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) right top / 1px 14px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) right top / 14px 1px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) left bottom / 1px 14px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) left bottom / 14px 1px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) right bottom / 1px 14px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) right bottom / 14px 1px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) 84px 250px / 1px 280px no-repeat;
  }}
  .tick {{
    position:absolute; left:78px; top:250px; width:13px; height:280px;
    background:
      linear-gradient(#8d4c1a,#8d4c1a) 0 0 / 7px 1px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) 0 50% / 7px 1px no-repeat,
      linear-gradient(#8d4c1a,#8d4c1a) 0 100% / 7px 1px no-repeat;
  }}
  img {{ width:168px; height:auto; margin:0 0 28px 36px; }}
  p {{
    margin:0 0 12px 36px;
    color:#8d4c1a;
    font-family:"IBM Plex Mono", ui-monospace, monospace;
    font-size:18px;
    font-weight:500;
    letter-spacing:.12em;
    text-transform:uppercase;
  }}
  h1 {{
    margin:0 0 18px 36px;
    font-family:Fraunces, Georgia, serif;
    font-size:92px;
    font-weight:600;
    letter-spacing:-.045em;
    line-height:.92;
  }}
  .meta {{
    margin-left:36px;
    max-width:920px;
    font-family:"IBM Plex Mono", ui-monospace, monospace;
    font-size:20px;
    letter-spacing:.02em;
    text-transform:none;
    color:#1c1712;
  }}
</style>
</head>
<body>
  <div class="marks"></div>
  <div class="tick"></div>
  <div>
    <img src="{logo}" alt="">
    <p>Windows and macOS</p>
    <h1>Kamero Admin</h1>
    <p class="meta">Flutter desktop · Rust FFI · SQLite · EdDSA</p>
  </div>
</body>
</html>
"""


def export_admin_cover() -> None:
    dest = PUBLIC / "projects" / "kamero-admin" / "hero.webp"
    shoot(admin_cover_html(), dest, WIDTH, HEIGHT)
    print(dest.relative_to(ROOT), dest.stat().st_size)


def export_covers() -> None:
    export_admin_cover()
    for slug in COVERS:
        dest = PUBLIC / "projects" / slug / "hero.webp"
        shoot(cover_html(slug), dest, WIDTH, HEIGHT)
        print(dest.relative_to(ROOT), dest.stat().st_size)


def main() -> None:
    for slug in PROJECTS:
        export_gallery(slug)
    export_covers()
    og = PUBLIC / "og.png"
    shoot(og_html(), og, 1200, 630)
    print(og.relative_to(ROOT), og.stat().st_size)


if __name__ == "__main__":
    main()
