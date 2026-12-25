#!/usr/bin/env python3
"""Apply a restrained color lift to the three Hoenn starter normal palettes."""
from __future__ import annotations

import colorsys
import sys
from pathlib import Path

# Palette indices are zero-based after the JASC header.
# Only each starter's characteristic green, orange, or blue shades are touched.
STARTERS = {
    "treecko": {4, 11, 12, 13, 14},
    "torchic": {5, 6, 7, 11, 12, 13},
    "mudkip": {1, 2, 3, 9, 11, 12, 13},
}

def adjust(rgb: tuple[int, int, int]) -> tuple[int, int, int]:
    r, g, b = (channel / 255 for channel in rgb)
    h, s, v = colorsys.rgb_to_hsv(r, g, b)
    s = min(1.0, s * 1.06)
    v = min(1.0, v * 1.015)
    out = colorsys.hsv_to_rgb(h, s, v)
    return tuple(max(0, min(255, round(channel * 255))) for channel in out)

def process(path: Path, indices: set[int]) -> None:
    lines = path.read_text(encoding="ascii").splitlines()
    if len(lines) < 19 or lines[0] != "JASC-PAL" or lines[1] != "0100" or lines[2] != "16":
        raise SystemExit(f"Unexpected palette format: {path}")
    for index in indices:
        line_index = 3 + index
        channels = tuple(int(value) for value in lines[line_index].split())
        if len(channels) != 3 or any(value < 0 or value > 255 for value in channels):
            raise SystemExit(f"Invalid RGB entry {index} in {path}")
        lines[line_index] = " ".join(str(value) for value in adjust(channels))
    path.write_text("\n".join(lines) + "\n", encoding="ascii")

def main() -> None:
    if len(sys.argv) != 2:
        raise SystemExit("usage: starter-palette-tune.py PATH_TO_GRAPHICS_POKEMON")
    root = Path(sys.argv[1])
    for starter, indices in STARTERS.items():
        palette = root / starter / "normal.pal"
        if not palette.is_file():
            raise SystemExit(f"Missing starter palette: {palette}")
        process(palette, indices)
        print(f"Adjusted {starter}: {len(indices)} color entries")

if __name__ == "__main__":
    main()
