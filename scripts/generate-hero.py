"""Draws the dashboard hero illustration (public/images/journey-light.svg / journey-dark.svg).

A paper-cut landscape: layered hills with soft shadows and paper grain. A flock of paper planes
(the applications) leaves from the left and thins out as it flies toward a glowing sun on the
horizon (the offer), while a small traveller with a backpack watches from the front hill.
Run: python scripts/generate-hero.py
"""

import math
import random
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "images"
W, H = 1200, 800

THEMES = {
    "light": dict(sky1="#e9f0ff", sky2="#fde8f1", sun="#ffffff", glow="#ffc7dc", plane="#1d5fd0", ink="#14213d",
                  hills=["#d7e3fb", "#b9cdf6", "#8fb0ee", "#5b8be3", "#1d5fd0"], accent="#c2185b", star="#1d5fd0",
                  path="#ffffff", grain=0.07),
    # Dark mode is a sunset: deep violet up high, warm orange at the horizon behind the sun.
    "dark": dict(sky1="#1d1a45", sky_mid="#7a3570", sky2="#f2875a", sun="#ffe6b3", glow="#ff8a4c", plane="#cfe0ff", ink="#0a0f1f",
                 hills=["#8a4775", "#673a6e", "#4a3066", "#312658", "#1f1d48"], accent="#f48fb1", star="#ffd9e6",
                 path="#ffd9b8", grain=0.09),
}


def wave(y, amp, freq, phase, step=20):
    """A closed hill shape: a smooth wave across the canvas, filled down to the bottom."""
    points = [(x, y + amp * math.sin(x / W * math.pi * freq + phase) + amp * 0.35 * math.sin(x / W * math.pi * freq * 2.3 + phase * 1.7))
              for x in range(0, W + step, step)]
    return f"M0 {H} L" + " L".join(f"{x:.0f} {py:.1f}" for x, py in points) + f" L{W} {H} Z"


def plane(x, y, angle, size, color, opacity):
    """A folded paper plane pointing along `angle` (radians)."""
    s = size
    body = [(s, 0), (-s * 0.8, -s * 0.55), (-s * 0.35, 0), (-s * 0.8, s * 0.55)]
    fold = [(s, 0), (-s * 0.35, 0), (-s * 0.55, s * 0.18)]

    def rot(p):
        return (x + p[0] * math.cos(angle) - p[1] * math.sin(angle), y + p[0] * math.sin(angle) + p[1] * math.cos(angle))

    poly = " ".join(f"{a:.1f},{b:.1f}" for a, b in map(rot, body))
    crease = " ".join(f"{a:.1f},{b:.1f}" for a, b in map(rot, fold))
    return (f'<g opacity="{opacity:.2f}"><polygon points="{poly}" fill="{color}"/>'
            f'<polygon points="{crease}" fill="#000" opacity="0.18"/></g>')


def bezier(t, p0, p1, p2, p3):
    u = 1 - t
    return tuple(u ** 3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t ** 3 * d for a, b, c, d in zip(p0, p1, p2, p3))


def draw(t):
    rnd = random.Random(11)  # same picture every run
    sun = (830, 318)

    # The flock: dense at the start, fewer and smaller as it nears the sun (250 applications -> 2 offers).
    flight = ((40, 560), (260, 300), (560, 180), (sun[0] - 40, sun[1] - 30))
    planes = []
    for i in range(46):
        tt = (i / 45) ** 1.9  # bunched near the start
        bx, by = bezier(tt, *flight)
        bx2, by2 = bezier(min(1, tt + 0.01), *flight)
        spread = 90 * (1 - tt) + 6
        px, py = bx + rnd.uniform(-spread, spread) * 0.6, by + rnd.uniform(-spread, spread)
        angle = math.atan2(by2 - by, bx2 - bx) + rnd.uniform(-0.25, 0.25)
        size = 15 - 9 * tt + rnd.uniform(-1.5, 1.5)
        planes.append(plane(px, py, angle, size, t["plane"], 0.95 - 0.55 * tt))
    # The two that make it, close to the sun, in the accent colour.
    planes.append(plane(sun[0] - 118, sun[1] - 52, -0.05, 9, t["accent"], 0.95))
    planes.append(plane(sun[0] - 96, sun[1] - 18, 0.12, 8, t["accent"], 0.9))

    stars = "".join(f'<circle cx="{rnd.uniform(0, W):.0f}" cy="{rnd.uniform(0, 330):.0f}" r="{rnd.uniform(1, 2.6):.1f}" '
                    f'fill="{t["star"]}" opacity="{rnd.uniform(0.15, 0.5):.2f}"/>' for _ in range(60))

    mid_stop = (f'<stop offset="0.28" stop-color="{t["sky_mid"]}"/><stop offset="0.55" stop-color="{t["sky2"]}"/>'
                if "sky_mid" in t else "")

    hills = t["hills"]
    layers = [
        (wave(430, 26, 2.2, 0.6), hills[0]),
        (wave(485, 34, 1.6, 2.1), hills[1]),
        (wave(560, 40, 1.3, 4.0), hills[2]),
        (wave(640, 36, 1.1, 0.9), hills[3]),
        (wave(720, 30, 0.9, 2.8), hills[4]),
    ]
    hill_svg = "".join(f'<path d="{d}" fill="{c}" filter="url(#paper)"/>' for d, c in layers)

    # A winding footpath from the front edge up to the horizon under the sun.
    road = f"M520 {H} C 620 720, 520 660, 640 610 S 820 520, 760 470 S {sun[0] - 10} 430, {sun[0]} 412"

    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-labelledby="t">
<title id="t">Paper-cut landscape: a flock of paper planes, the applications, thins out as it flies toward a glowing sun on the horizon, the job offer, while a small traveller with a backpack watches from a hill.</title>
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="{t["sky1"]}"/>{mid_stop}<stop offset="1" stop-color="{t["sky2"]}"/></linearGradient>
  <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="{t["glow"]}" stop-opacity="0.9"/><stop offset="1" stop-color="{t["glow"]}" stop-opacity="0"/></radialGradient>
  <filter id="paper" x="-5%" y="-20%" width="110%" height="140%"><feDropShadow dx="0" dy="-6" stdDeviation="7" flood-color="#0b1530" flood-opacity="0.22"/></filter>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 {t["grain"]} 0"/></filter>
  <clipPath id="frame"><rect width="{W}" height="{H}" rx="36"/></clipPath>
</defs>
<g clip-path="url(#frame)">
<rect width="{W}" height="{H}" fill="url(#sky)"/>
{stars}
<circle cx="{sun[0]}" cy="{sun[1]}" r="260" fill="url(#glow)"/>
<circle cx="{sun[0]}" cy="{sun[1]}" r="150" fill="none" stroke="{t["sun"]}" stroke-opacity="0.35" stroke-width="2"/>
<circle cx="{sun[0]}" cy="{sun[1]}" r="118" fill="none" stroke="{t["sun"]}" stroke-opacity="0.5" stroke-width="2" stroke-dasharray="3 9"/>
<circle cx="{sun[0]}" cy="{sun[1]}" r="86" fill="{t["sun"]}"/>
<g transform="translate({sun[0]} {sun[1] + 4})">
  <rect x="-26" y="-18" width="52" height="38" rx="7" fill="{t["accent"]}"/>
  <path d="M-10 -18 v-7 a5 5 0 0 1 5 -5 h10 a5 5 0 0 1 5 5 v7" fill="none" stroke="{t["accent"]}" stroke-width="5"/>
  <rect x="-26" y="-3" width="52" height="4" fill="{t["sun"]}" opacity="0.55"/>
</g>
{"".join(planes)}
{hill_svg}
<path d="{road}" fill="none" stroke="{t["path"]}" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 16" opacity="0.9"/>
<!-- traveller on the front hill, facing the sun -->
<g transform="translate(300 668)" stroke="{t["ink"]}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">
  <path d="M0 0 L-9 46 M4 0 L16 44"/>
  <path d="M2 -52 C0 -30 0 -16 2 0"/>
  <path d="M2 -38 L22 -14"/>
  <rect x="-26" y="-56" width="24" height="38" rx="8" fill="{t["accent"]}"/>
  <circle cx="4" cy="-68" r="13" fill="{t["ink"]}"/>
</g>
<rect width="{W}" height="{H}" filter="url(#grain)"/>
</g>
</svg>
'''


if __name__ == "__main__":
    for name, theme in THEMES.items():
        (OUT / f"journey-{name}.svg").write_text(draw(theme), encoding="utf-8")
    print("wrote journey-light.svg and journey-dark.svg")
