"""Render the PNG icons and the social share image from HTML.

Run from the repository root after changing the logo or the slogan:
    python tools/make-images.py

Needs Playwright for Python (pip install playwright, then playwright install chromium)
and an internet connection for the Instrument Sans font.
"""
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "img"

FONT = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&display=swap">'

# The logo mark on a square, full-bleed background. iOS and Android round the corners themselves.
MARK_PATHS = """
  <path d="M11 24.5V13a5 5 0 0 1 5-5h6.5M11 16.5h5.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="21.5" cy="16.5" r="2.4" fill="#F4B740"/>
"""


def icon_html(size: int) -> str:
    # The mark sits inside the safe zone of a maskable icon (inner 80%).
    return f"""<!DOCTYPE html><html><body style="margin:0">
<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#11604F"/>
  <g transform="translate(16 16) scale(0.92) translate(-16.75 -16.25)">{MARK_PATHS}</g>
</svg></body></html>"""


OG_HTML = f"""<!DOCTYPE html><html><head>{FONT}
<style>
  * {{ margin: 0; box-sizing: border-box; }}
  body {{ width: 1200px; height: 630px; overflow: hidden; background: #EEF3EF; color: #10221D;
         font-family: "Instrument Sans", system-ui, sans-serif; position: relative; }}
  .route {{ position: absolute; inset: 0; }}
  .route path {{ fill: none; stroke: #11604F; stroke-opacity: 0.22; stroke-width: 3; stroke-dasharray: 3 16; stroke-linecap: round; }}
  .wrap {{ position: absolute; inset: 0; padding: 72px 96px; display: flex; flex-direction: column; justify-content: space-between; }}
  .brand {{ display: flex; align-items: center; gap: 18px; font-size: 40px; font-weight: 600; letter-spacing: -0.02em; }}
  h1 {{ font-size: 108px; line-height: 0.95; font-weight: 600; font-variation-settings: "wdth" 80; letter-spacing: -0.035em; }}
  h1 span {{ display: block; }}
  p {{ max-width: 600px; font-size: 28px; line-height: 1.35; color: #3E524B; letter-spacing: -0.005em; }}
</style></head><body>
<svg class="route" viewBox="0 0 1200 630" aria-hidden="true">
  <path d="M640 650 C 820 610, 980 600, 1030 470 S 1120 200, 1240 160"/>
  <circle cx="1030" cy="470" r="13" fill="#F4B740"/>
</svg>
<div class="wrap">
  <div class="brand">
    <svg width="56" height="56" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#11604F"/>{MARK_PATHS}</svg>
    Faunway
  </div>
  <h1><span>Any pet.</span><span>Any need.</span><span>One app.</span></h1>
  <p>Trusted pet services and specialized care, matched to your animal.</p>
</div>
</body></html>"""


def main() -> None:
    IMG.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for name, size in [("apple-touch-icon.png", 180), ("icon-512.png", 512)]:
            page = browser.new_page(viewport={"width": size, "height": size})
            page.set_content(icon_html(size))
            page.screenshot(path=str(IMG / name))
            page.close()
        page = browser.new_page(viewport={"width": 1200, "height": 630})
        page.set_content(OG_HTML, wait_until="networkidle")
        page.evaluate("document.fonts.ready")
        page.screenshot(path=str(IMG / "og-image.png"))
        browser.close()
    for name in ("apple-touch-icon.png", "icon-512.png", "og-image.png"):
        print(IMG / name, (IMG / name).stat().st_size, "bytes")


if __name__ == "__main__":
    main()
