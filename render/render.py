#!/usr/bin/env python3
"""Placeholder frame renderer for RoidNet episodes.

This exists to prove the path from GitHub Actions to a set of numbered PNGs. It is
not a film: every frame it draws is the identity palette, the Alexandria face, the
episode id and the frame number. The look of the next film is not known yet, so
nothing here should be mistaken for art direction.

It is deliberately small and dependency-light (Pillow and the standard library), and
it takes a frame range rather than a whole episode so that ten slices can be rendered
as ten parallel jobs and stitched afterwards.

    python render/render.py --episode placeholder-001 --from 0 --to 30 --out frames

Writes one PNG per frame, named <episode>_<frame:05d>.png, and prints a JSON summary.
"""

from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

# The palette is owned by colours.ts at the repository root, which is the single
# source of truth. These values mirror it; if they ever disagree, colours.ts wins.
PALETTE = {
    "paper": "#EFECE6",
    "ink": "#0B1020",
    "violet": "#6C3BFF",
    "cyan": "#19D3FF",
    "lemon": "#FFD84D",
    "coral": "#FF5C39",
}

WIDTH, HEIGHT = 1080, 1920
WEIGHT_BLACK = 900
ROOT = Path(__file__).resolve().parent.parent
FONT_PATH = ROOT / "fonts" / "Alexandria-Variable.ttf"

# A slice larger than this is almost certainly a mistake, not a render.
MAX_FRAMES_PER_JOB = 600


def face(size: int, weight: int = WEIGHT_BLACK) -> ImageFont.FreeTypeFont:
    """Load the brand face at a weight. Variable axis, so one file serves every weight."""
    layout = getattr(getattr(ImageFont, "Layout", None), "RAQM", None)
    kwargs = {"layout_engine": layout} if layout is not None else {}
    font = ImageFont.truetype(str(FONT_PATH), size, **kwargs)
    try:
        font.set_variation_by_axes([weight])
    except Exception:  # a static instance has no axes; the default weight is still usable
        pass
    return font


def draw_frame(episode: str, index: int, total: int) -> Image.Image:
    img = Image.new("RGB", (WIDTH, HEIGHT), PALETTE["paper"])
    draw = ImageDraw.Draw(img)

    # Panel geometry: one dimensional panel, hairline edge, soft shadow falling one way.
    px0, py0, px1, py1 = 108, 1210, WIDTH - 108, 1600

    shadow = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shadow)
    for step in range(26, 0, -1):
        sdraw.rectangle(
            [px0 - step * 0.5, py0 + step, px1 + step * 0.5, py1 + step],
            fill=(11, 16, 32, 3),
        )
    img = Image.alpha_composite(img.convert("RGBA"), shadow).convert("RGB")
    draw = ImageDraw.Draw(img)

    draw.rectangle([px0, py0, px1, py1], fill=PALETTE["paper"], outline=PALETTE["ink"], width=2)
    draw.rectangle([px0, py0, px0 + 14, py1], fill=PALETTE["cyan"])

    draw.text((px0 + 56, py0 + 44), episode, font=face(38, 400), fill=PALETTE["ink"])

    # The frame number is the one big thing in the frame, so it is fitted to the panel
    # rather than set at a fixed size: five digits at 300px run past the edge.
    number = f"{index:05d}"
    max_w = (px1 - px0) - 112
    max_h = (py1 - py0) - 240
    size = max_h
    while size > 40:
        candidate = face(size)
        box = draw.textbbox((0, 0), number, font=candidate)
        if box[2] - box[0] <= max_w and box[3] - box[1] <= max_h:
            break
        size -= 10
    box = draw.textbbox((0, 0), number, font=candidate)
    band_top, band_bottom = py0 + 108, py1 - 96
    y = band_top + ((band_bottom - band_top) - (box[3] - box[1])) // 2
    draw.text((px0 + 56 - box[0], y - box[1]), number, font=candidate, fill=PALETTE["ink"])

    draw.text(
        (px0 + 60, py1 - 74),
        f"placeholder frame {index} of {total}",
        font=face(34, 400),
        fill=PALETTE["ink"],
    )

    # Header line: the publisher mark in type, not the logo file.
    draw.text((108, 132), "RoidNet", font=face(46, 400), fill=PALETTE["ink"])
    draw.rectangle([108, 214, 236, 222], fill=PALETTE["violet"])

    return img


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Render a slice of placeholder frames.")
    parser.add_argument("--episode", required=True, help="episode id, used in the file names")
    parser.add_argument("--from", dest="start", type=int, required=True, help="first frame, inclusive")
    parser.add_argument("--to", dest="end", type=int, required=True, help="last frame, exclusive")
    parser.add_argument("--out", default="frames", help="output directory for PNGs")
    args = parser.parse_args(argv)

    if args.start < 0 or args.end <= args.start:
        parser.error(f"bad range: from {args.start} to {args.end}, need 0 <= from < to")
    if args.end - args.start > MAX_FRAMES_PER_JOB:
        parser.error(f"range of {args.end - args.start} frames exceeds {MAX_FRAMES_PER_JOB} per job")

    if not FONT_PATH.exists():
        print(f"missing font: {FONT_PATH}", file=sys.stderr)
        return 1

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)

    started = time.time()
    written = []
    for index in range(args.start, args.end):
        path = out / f"{args.episode}_{index:05d}.png"
        draw_frame(args.episode, index, args.end).save(path, optimize=True)
        written.append(path)

    summary = {
        "episode": args.episode,
        "from": args.start,
        "to": args.end,
        "frames": len(written),
        "size": [WIDTH, HEIGHT],
        "out": str(out),
        "first": str(written[0]) if written else None,
        "last": str(written[-1]) if written else None,
        "seconds": round(time.time() - started, 2),
    }
    print(json.dumps(summary))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
