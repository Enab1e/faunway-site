"""Render the PNG icons and the social share image from HTML.

Run from the repository root after changing the logo, the hero photo or the slogan:
    python tools/make-images.py

Needs Playwright for Python (pip install playwright, then playwright install chromium)
and an internet connection for the Inter font.
"""
import base64
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "img"

FONT = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..800&display=swap">'

# The Faunway mark (viewBox 0 0 43 41), same paths as in index.html.
MARK = ('<path d="M3 37.4 13.7 12C16.8 4.8 21.4 2.2 29.3 2.2H42l-3.5 7.1H28c-4.5 0-7 1.5-8.8 5.8l-8.9 22.3z"/>'
        '<path d="M15.6 37.4 23 19.7c1.5-3.7 3.8-5.1 7.5-5.1h6.4l-3 6.8h-3.1c-1.4 0-2.1.7-2.8 2.3l-5.6 13.7z"/>')


def icon_html(size: int) -> str:
    # Square, full-bleed background: iOS and Android round the corners themselves.
    # The mark stays inside the inner 70% so it survives maskable cropping.
    return f"""<!DOCTYPE html><html><body style="margin:0">
<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#14372b"/>
  <g fill="#c5eaaa" transform="translate(11.5 12.5)">{MARK}</g>
</svg></body></html>"""


def og_html(hero_uri: str) -> str:
    return f"""<!DOCTYPE html><html><head>{FONT}
<style>
  * {{ margin: 0; box-sizing: border-box; }}
  body {{ width: 1200px; height: 630px; overflow: hidden; background: #102b24; color: #f8faf4;
         font-family: Inter, Arial, sans-serif; position: relative; }}
  .art {{ position: absolute; inset: 0 0 0 36%; background: url('{hero_uri}') 60% 45% / cover; }}
  .art:before {{ content: ""; position: absolute; inset: 0;
                 background: linear-gradient(90deg, #102b24 0%, rgba(16,43,36,.85) 12%, rgba(16,43,36,.15) 40%, transparent 60%); }}
  .copy {{ position: absolute; left: 80px; top: 0; bottom: 0; display: flex; flex-direction: column; justify-content: center; }}
  .brand {{ display: flex; align-items: center; gap: 12px; font-size: 38px; font-weight: 720; letter-spacing: -1.9px; margin-bottom: 44px; }}
  .brand svg {{ width: 44px; height: 42px; fill: #c3e7a7; }}
  h1 {{ font-size: 112px; font-weight: 650; line-height: .94; letter-spacing: -.06em; }}
  h1 span {{ display: block; }}
  h1 em {{ font-style: normal; color: #c1e5a5; }}
</style></head><body>
<div class="art"></div>
<div class="copy">
  <div class="brand"><svg viewBox="0 0 43 41" aria-hidden="true">{MARK}</svg>Faunway</div>
  <h1><span>Any pet.</span><span>Any need.</span><span><em>One app.</em></span></h1>
</div>
</body></html>"""


def main() -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for name, size in [("apple-touch-icon.png", 180), ("icon-512.png", 512)]:
            page = browser.new_page(viewport={"width": size, "height": size})
            page.set_content(icon_html(size))
            page.screenshot(path=str(IMG / name))
            page.close()
        page = browser.new_page(viewport={"width": 1200, "height": 630})
        hero = "data:image/webp;base64," + base64.b64encode((IMG / "hero.webp").read_bytes()).decode()
        page.set_content(og_html(hero), wait_until="networkidle")
        page.evaluate("document.fonts.ready")
        page.screenshot(path=str(IMG / "og-image.jpg"), type="jpeg", quality=88)
        browser.close()
    for name in ("apple-touch-icon.png", "icon-512.png", "og-image.jpg"):
        print(IMG / name, (IMG / name).stat().st_size, "bytes")


if __name__ == "__main__":
    main()
