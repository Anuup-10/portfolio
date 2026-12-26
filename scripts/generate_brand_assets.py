#!/usr/bin/env python3
"""Generate the SIGNAL LEDGER brand assets for the portfolio.

Outputs (relative to the repository root, i.e. the parent of ``scripts/``):

* ``public/favicon.svg``  — ink ground, vermilion oscilloscope trace, paper "A" monogram
* ``public/og-image.png`` — 1200x630 Open Graph card (ink ground, display headline,
  mono micro-labels, vermilion trace)

Design tokens follow ``docs/redesign/art-direction.md``:
ink ``#14110E``, ink-raised ``#1E1A15``, ink-line ``#332B22``, paper ``#F4EFE3``,
paper-deep ``#E9E2D2``, text-invert-soft ``#BDB2A0``, vermilion-bright ``#FF5A36``.

Usage (from the repository root)::

    python scripts/generate_brand_assets.py
    # or with a venv that has Pillow:
    D:/FYP/.venv/Scripts/python.exe -I scripts/generate_brand_assets.py

Only Pillow is required. Fraunces is used when a ``.ttf``/``.otf`` build is found
(see ``FRAUNCES_SEARCH_DIRS``); otherwise the script falls back to Georgia and
Consolas from the Windows font directory, then to any PIL-bundled font.
The output is deterministic: running the script twice yields identical bytes.
"""

from __future__ import annotations

import sys
from pathlib import Path

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError as exc:  # pragma: no cover - dependency hint
    sys.exit(
        "Pillow is required to generate brand assets: "
        "install it with `pip install pillow`.\n"
        f"Original error: {exc}"
    )

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_DIR = ROOT / "public"
FAVICON_PATH = PUBLIC_DIR / "favicon.svg"
OG_IMAGE_PATH = PUBLIC_DIR / "og-image.png"

# ── Palette (SIGNAL LEDGER) ──────────────────────────────────────────────────
INK = (20, 17, 14)              # #14110E
INK_RAISED = (30, 26, 21)       # #1E1A15
INK_LINE = (51, 43, 34)         # #332B22
PAPER = (244, 239, 227)         # #F4EFE3
PAPER_DEEP = (233, 226, 210)    # #E9E2D2
INVERT_SOFT = (189, 178, 160)   # #BDB2A0
VERMILION = (208, 64, 31)       # #D0401F
VERMILION_BRIGHT = (255, 90, 54)  # #FF5A36
TEAL_BRIGHT = (61, 220, 151)    # #3DDC97

# ── Canvas ───────────────────────────────────────────────────────────────────
W, H = 1200, 630
MARGIN_X = 84
INNER_RIGHT = W - MARGIN_X
MAX_TEXT_WIDTH = INNER_RIGHT - MARGIN_X

# ── Font discovery ───────────────────────────────────────────────────────────
FRAUNCES_SEARCH_DIRS = [
    ROOT / "scripts" / "fonts",
    ROOT / "assets" / "fonts",
    ROOT / "node_modules" / "@fontsource" / "fraunces" / "files",
    ROOT / "node_modules" / "@fontsource-variable" / "fraunces" / "files",
]
WINDOWS_FONTS = Path("C:/Windows/Fonts")


def _find_fraunces() -> dict[str, list[Path]]:
    """Return candidate Fraunces files bucketed by style, if any exist on disk."""
    found: dict[str, list[Path]] = {"regular": [], "bold": [], "italic": [], "bold_italic": []}
    for folder in FRAUNCES_SEARCH_DIRS:
        if not folder.is_dir():
            continue
        for path in sorted(folder.iterdir()):
            if path.suffix.lower() not in {".ttf", ".otf"}:
                continue
            lowered = path.name.lower()
            if "fraunces" not in lowered:
                continue
            is_bold = "bold" in lowered or "wght" in lowered and "900" in lowered
            is_italic = "italic" in lowered
            if is_bold and is_italic:
                found["bold_italic"].append(path)
            elif is_italic:
                found["italic"].append(path)
            elif is_bold:
                found["bold"].append(path)
            else:
                found["regular"].append(path)
    return found


FRAUNCES = _find_fraunces()


def _candidate_files(style: str) -> list[Path]:
    """Ordered file candidates for a display style (Fraunces first, then Georgia)."""
    georgia = {
        "regular": ["georgia.ttf", "Georgia.ttf"],
        "bold": ["georgiab.ttf", "Georgia Bold.ttf"],
        "italic": ["georgiai.ttf", "Georgia Italic.ttf"],
        "bold_italic": ["georgiaz.ttf", "Georgia Bold Italic.ttf"],
    }[style]
    paths: list[Path] = list(FRAUNCES.get(style, []))
    # A variable Fraunces file may live under a single bucket; reuse it for other styles.
    for bucket in ("regular", "bold", "italic", "bold_italic"):
        paths.extend(FRAUNCES.get(bucket, []))
    paths.extend(WINDOWS_FONTS / name for name in georgia)
    # De-duplicate while keeping order.
    seen: set[str] = set()
    unique: list[Path] = []
    for path in paths:
        key = str(path).lower()
        if key not in seen:
            seen.add(key)
            unique.append(path)
    return unique


def _load_font(candidates: list[Path | str], size: int, variation: tuple[int, ...] | None = None):
    """Load the first usable font, falling back to Pillow's bundled default."""
    for candidate in candidates:
        path = Path(candidate)
        if not path.is_file():
            continue
        try:
            font = ImageFont.truetype(str(path), size)
        except OSError:
            continue
        if variation and hasattr(font, "set_variation_by_axes"):
            try:
                font.set_variation_by_axes(list(variation))
            except Exception:  # noqa: BLE001 - axis order differs between builds
                pass
        return font
    # Last resort: font names resolvable by FreeType, then PIL's built-in font.
    for name in ("DejaVuSerif.ttf", "DejaVuSansMono.ttf", "arial.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    try:
        return ImageFont.load_default(size=size)
    except TypeError:  # Pillow < 10
        return ImageFont.load_default()


def display_font(style: str, size: int):
    """Serif display font (Fraunces → Georgia)."""
    variation = None
    if FRAUNCES.get(style) or FRAUNCES.get("regular"):
        # Fraunces variation axes are opsz, wght, SOFT, WONK; apply only on variable files.
        axes = {
            "regular": (72, 420, 40, 0),
            "bold": (144, 600, 20, 0),
            "italic": (96, 420, 60, 0),
            "bold_italic": (144, 600, 60, 0),
        }[style]
        variation = axes
    return _load_font(_candidate_files(style), size, variation=variation)


def mono_font(size: int, bold: bool = False):
    """Mono micro-label font (Consolas)."""
    names = ["consolab.ttf", "Consolas Bold.ttf"] if bold else ["consola.ttf", "Consolas.ttf"]
    candidates: list[Path | str] = [WINDOWS_FONTS / n for n in names]
    candidates.extend(names)
    return _load_font(candidates, size)


def _measure(draw: ImageDraw.ImageDraw, text: str, font) -> float:
    try:
        return draw.textlength(text, font=font)
    except AttributeError:  # very old Pillow
        return draw.textsize(text, font=font)[0]


def fit_display(draw: ImageDraw.ImageDraw, text: str, style: str, max_width: float, start: int, minimum: int = 24, step: int = 2):
    """Largest display font size (<= start) whose rendered width fits max_width."""
    size = start
    while size > minimum:
        font = display_font(style, size)
        if _measure(draw, text, font) <= max_width:
            return font, size
        size -= step
    return display_font(style, minimum), minimum


def draw_tracked(draw: ImageDraw.ImageDraw, x: float, baseline: float, text: str, font, fill, tracking: float = 0.0, anchor: str = "left") -> float:
    """Draw letter-spaced text; returns the total width. anchor: left | right | center."""
    widths = [_measure(draw, ch, font) for ch in text]
    total = sum(widths) + tracking * max(len(text) - 1, 0)
    if anchor == "right":
        x -= total
    elif anchor == "center":
        x -= total / 2
    cursor = x
    for ch, w in zip(text, widths):
        draw.text((cursor, baseline), ch, font=font, fill=fill, anchor="ls")
        cursor += w + tracking
    return total


# ── Drawing helpers ──────────────────────────────────────────────────────────
def draw_ledger_grid(draw: ImageDraw.ImageDraw) -> None:
    """Faint ruled ledger grid behind the card, with registration crosses."""
    top = 104
    for y in range(top + 42, H, 42):
        draw.line([(0, y), (W, y)], fill=INK_RAISED, width=1)
    for x in range(MARGIN_X, INNER_RIGHT + 1, 42):
        draw.line([(x, top + 2), (x, H)], fill=INK_RAISED, width=1)
    # Registration marks where every fourth rule crosses the spine.
    for i, y in enumerate(range(top + 42 * 2, H, 42 * 2)):
        for x in range(MARGIN_X + (42 * 2 if i % 2 else 0), INNER_RIGHT + 1, 42 * 2):
            draw.line([(x - 4, y), (x + 4, y)], fill=INK_LINE, width=1)
            draw.line([(x, y - 4), (x, y + 4)], fill=INK_LINE, width=1)


def draw_corner_ticks(draw: ImageDraw.ImageDraw, inset: int = 36, length: int = 30, width: int = 4, fill=VERMILION_BRIGHT) -> None:
    """Four vermilion crop marks in the corners."""
    corners = [
        # (corner x, corner y, dx, dy)
        (inset, inset, 1, 1),
        (W - inset, inset, -1, 1),
        (inset, H - inset, 1, -1),
        (W - inset, H - inset, -1, -1),
    ]
    for cx, cy, dx, dy in corners:
        draw.line([(cx, cy), (cx + dx * length, cy)], fill=fill, width=width)
        draw.line([(cx, cy), (cx, cy + dy * length)], fill=fill, width=width)


def draw_trace(draw: ImageDraw.ImageDraw, baseline: int) -> None:
    """Vermilion oscilloscope trace: flat line with a cluster of signal spikes."""
    points = [
        (MARGIN_X, baseline),
        (240, baseline),
        (262, baseline - 8),
        (284, baseline + 16),
        (306, baseline - 6),
        (328, baseline),
        (420, baseline),
        (444, baseline - 26),
        (468, baseline + 30),
        (492, baseline - 46),
        (516, baseline + 24),
        (540, baseline - 30),
        (564, baseline + 34),
        (588, baseline - 4),
        (612, baseline),
        (760, baseline),
        (784, baseline + 10),
        (806, baseline - 12),
        (828, baseline + 8),
        (850, baseline),
        (INNER_RIGHT, baseline),
    ]
    draw.line(points, fill=VERMILION_BRIGHT, width=4, joint="curve")
    # Terminal ticks at the ends of the sweep.
    for x in (MARGIN_X, INNER_RIGHT):
        draw.line([(x, baseline - 7), (x, baseline + 7)], fill=VERMILION_BRIGHT, width=2)


# ── Open Graph card ──────────────────────────────────────────────────────────
def build_og_image() -> Image.Image:
    img = Image.new("RGB", (W, H), INK)
    draw = ImageDraw.Draw(img)

    draw_ledger_grid(draw)
    draw_corner_ticks(draw)

    # Top rule under the micro-label row.
    draw.line([(MARGIN_X, 104), (INNER_RIGHT, 104)], fill=INK_LINE, width=2)

    # Micro-label row (mono, uppercase, tracked).
    micro = mono_font(19, bold=True)
    left_x = MARGIN_X
    section_x = left_x
    section_w = draw_tracked(draw, section_x, 80, "§", micro, VERMILION_BRIGHT, tracking=0)
    draw_tracked(draw, section_x + section_w + 14, 80, "SIGNAL LEDGER", micro, INVERT_SOFT, tracking=3.2)
    draw_tracked(
        draw,
        INNER_RIGHT,
        80,
        "PORTFOLIO — ANUUP-10.GITHUB.IO/PORTFOLIO",
        micro,
        INVERT_SOFT,
        tracking=2.6,
        anchor="right",
    )

    # Headline line 1: ANUP.EXE (paper, bold display).
    line1 = "ANUP.EXE"
    font1, _size1 = fit_display(draw, line1, "bold", 760, start=152, minimum=64)
    draw.text((MARGIN_X, 262), line1, font=font1, fill=PAPER, anchor="ls")

    # Headline line 2: — The Digital Nerve Center (paper, italic display, vermilion dash).
    line2 = "— The Digital Nerve Center"
    font2, _size2 = fit_display(draw, line2, "italic", MAX_TEXT_WIDTH, start=86, minimum=40)
    draw.text((MARGIN_X, 362), line2, font=font2, fill=PAPER, anchor="ls")
    draw.text((MARGIN_X, 362), "—", font=font2, fill=VERMILION_BRIGHT, anchor="ls")

    # Subline: I explore the space between signal & threat.
    sub = "I explore the space between signal & threat."
    sub_font, _size3 = fit_display(draw, sub, "italic", MAX_TEXT_WIDTH, start=48, minimum=28)
    sub_baseline = 452
    draw.text((MARGIN_X, sub_baseline), sub, font=sub_font, fill=INVERT_SOFT, anchor="ls")
    prefix = "I explore the space between "
    prefix_w = _measure(draw, prefix, sub_font)
    draw.text((MARGIN_X + prefix_w, sub_baseline), "signal & threat.", font=sub_font, fill=VERMILION_BRIGHT, anchor="ls")

    # Trace along the lower band.
    draw_trace(draw, baseline=560)

    # Small live-status marker next to the trace start.
    led_y = 598
    draw.ellipse([MARGIN_X, led_y - 4, MARGIN_X + 8, led_y + 4], fill=TEAL_BRIGHT)
    draw_tracked(
        draw,
        MARGIN_X + 18,
        led_y + 6,
        "SIGNAL ACQUIRED",
        mono_font(15, bold=True),
        INVERT_SOFT,
        tracking=2.4,
    )

    return img


# ── Favicon (SVG, kept in sync with the PNG) ─────────────────────────────────
FAVICON_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="ANUP.EXE">
  <rect width="64" height="64" fill="#14110E"/>
  <g fill="none" stroke="#332B22" stroke-width="1">
    <path d="M0 21.5 H64"/>
    <path d="M0 42.5 H64"/>
    <path d="M21.5 0 V64"/>
    <path d="M42.5 0 V64"/>
  </g>
  <path d="M4 48 H24.5 L27 43 L29.5 54 L32.5 30 L35 52 L37.5 42 L40 48 H60" fill="none" stroke="#FF5A36" stroke-width="2.4" stroke-linejoin="miter" stroke-linecap="square"/>
  <g fill="none" stroke="#F4EFE3">
    <path d="M28 13.6 H36.6" stroke-width="2.2"/>
    <path d="M32 13.5 L18.7 50" stroke-width="4.2"/>
    <path d="M32 13.5 L45.3 50" stroke-width="2.6"/>
    <path d="M23.6 39.2 H40.4" stroke-width="2.2"/>
    <path d="M13 50.7 H24.5" stroke-width="2.6"/>
    <path d="M39.5 50.7 H51" stroke-width="2.6"/>
  </g>
</svg>
"""


def main() -> int:
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)

    FAVICON_PATH.write_text(FAVICON_SVG, encoding="utf-8", newline="\n")
    print(f"wrote {FAVICON_PATH.relative_to(ROOT)}")

    image = build_og_image()
    image.save(OG_IMAGE_PATH, format="PNG", optimize=True)
    print(f"wrote {OG_IMAGE_PATH.relative_to(ROOT)} ({image.width}x{image.height})")

    using_fraunces = any(FRAUNCES.values())
    if not using_fraunces:
        print(
            "note: no Fraunces .ttf/.otf found in "
            + ", ".join(str(p.relative_to(ROOT)) for p in FRAUNCES_SEARCH_DIRS)
            + "; fell back to Georgia/Consolas."
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
