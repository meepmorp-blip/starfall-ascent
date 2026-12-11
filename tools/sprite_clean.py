# Turns an AI-made sprite image (magenta background, a grid of frames) into game-ready pixel frames.
# - removes the magenta background (and its pink fringe)
# - cuts the image into cols x rows cells
# - scales every frame by the SAME amount so the character is ~58 px tall in a 48x64 frame
# - locks all frames to one shared palette (16 colors by default)
# - adds a 1-pixel dark outline, lines up the feet on one baseline, centers each frame
# Usage: python sprite_clean.py <image> <cols> <rows> <out_dir> [--w 48] [--h 64] [--colors 16] [--height 58]
# Output: <out_dir>/frames.png (cols x rows grid of w x h frames), <out_dir>/preview_x6.png, <out_dir>/frames.json
import sys, json, os, argparse
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument('image'); ap.add_argument('cols', type=int); ap.add_argument('rows', type=int); ap.add_argument('out')
ap.add_argument('--w', type=int, default=48); ap.add_argument('--h', type=int, default=64)
ap.add_argument('--colors', type=int, default=32); ap.add_argument('--height', type=int, default=58)
a = ap.parse_args()
os.makedirs(a.out, exist_ok=True)

def is_bg(r, g, b):
    # magenta and its anti-aliased fringe
    return (r > 150 and b > 150 and g < 120) or (r > 120 and b > 120 and g < 70 and abs(r - b) < 90)

src = Image.open(a.image).convert('RGBA')
px = src.load()
for y in range(src.height):
    for x in range(src.width):
        r, g, b, al = px[x, y]
        if is_bg(r, g, b): px[x, y] = (0, 0, 0, 0)
# pink fringe: opaque pixels touching the background that are tinted magenta lose that tint (or are dropped if mostly pink)
for y in range(1, src.height - 1):
    for x in range(1, src.width - 1):
        r, g, b, al = px[x, y]
        if al == 0: continue
        if any(px[x + dx, y + dy][3] == 0 for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
            m = min(r, b) - g
            if m > 60: px[x, y] = (0, 0, 0, 0)
            elif m > 20: px[x, y] = (r - m // 2, g, b - m // 2, 255)

def keep_main(cell):
    # keep the biggest connected shape (the character) plus big shapes touching its box (weapon, cape); drop stray bits and borders
    w, h = cell.size; al = cell.split()[3].load(); seen = [[False] * w for _ in range(h)]; comps = []
    for y0 in range(h):
        for x0 in range(w):
            if seen[y0][x0] or al[x0, y0] == 0: continue
            st = [(x0, y0)]; seen[y0][x0] = True; pts = []
            while st:
                x, y = st.pop(); pts.append((x, y))
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < w and 0 <= ny < h and not seen[ny][nx] and al[nx, ny] > 0: seen[ny][nx] = True; st.append((nx, ny))
            xs = [q[0] for q in pts]; ys = [q[1] for q in pts]; comps.append((len(pts), (min(xs), min(ys), max(xs), max(ys)), pts))
    if not comps: return None
    comps.sort(key=lambda c: -c[0]); main = comps[0]; bx0, by0, bx1, by1 = main[1]; pad = 6
    keep = [main] + [c for c in comps[1:] if c[0] >= 12 and not (c[0] < 400 and (c[1][0] <= 1 or c[1][2] >= w - 2)) and c[1][0] <= bx1 + pad and c[1][2] >= bx0 - pad and c[1][1] <= by1 + pad and c[1][3] >= by0 - pad
                     and (c[1][3] - c[1][1]) < h * 0.9 and (c[1][2] - c[1][0]) < w * 0.9]
    out = Image.new('RGBA', cell.size, (0, 0, 0, 0)); src_px = cell.load(); op = out.load()
    for c in keep:
        for x, y in c[2]: op[x, y] = src_px[x, y]
    bb = out.getbbox(); return out.crop(bb) if bb else None

cw, ch = src.width / a.cols, src.height / a.rows
cells = []
for r in range(a.rows):
    for c in range(a.cols):
        cell = src.crop((round(c * cw), round(r * ch), round((c + 1) * cw), round((r + 1) * ch)))
        cells.append(keep_main(cell))

tallest = max(c.height for c in cells if c)
k = a.height / tallest  # one shared scale keeps the character the same size in every frame
small = []
for c in cells:
    if not c: small.append(None); continue
    s = c.resize((max(1, round(c.width * k)), max(1, round(c.height * k))), Image.BOX)
    al = s.split()[3].point(lambda v: 255 if v > 110 else 0)
    s.putalpha(al)
    small.append(s)

# shared palette from all opaque pixels
strip_w = sum(s.width for s in small if s)
strip = Image.new('RGB', (max(1, strip_w), max(s.height for s in small if s)), (0, 0, 0))
x = 0
for s in small:
    if s: strip.paste(s.convert('RGB'), (x, 0), s); x += s.width
pal = strip.quantize(colors=a.colors, method=Image.Quantize.MEDIANCUT, kmeans=3)

sheet = Image.new('RGBA', (a.cols * a.w, a.rows * a.h), (0, 0, 0, 0))
for i, s in enumerate(small):
    if not s: continue
    q = s.convert('RGB').quantize(palette=pal, dither=Image.Dither.NONE).convert('RGBA')
    q.putalpha(s.split()[3])
    f = Image.new('RGBA', (a.w, a.h), (0, 0, 0, 0))
    ox = (a.w - q.width) // 2; oy = a.h - 2 - q.height  # feet on the same baseline
    f.alpha_composite(q, (max(0, ox), max(0, oy)))
    # 1-pixel dark outline around the figure
    fp = f.load(); out = []
    for yy in range(a.h):
        for xx in range(a.w):
            if fp[xx, yy][3] == 0 and any(0 <= xx + dx < a.w and 0 <= yy + dy < a.h and fp[xx + dx, yy + dy][3] > 0 for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                out.append((xx, yy))
    for xx, yy in out: fp[xx, yy] = (20, 16, 26, 255)
    sheet.alpha_composite(f, ((i % a.cols) * a.w, (i // a.cols) * a.h))

sheet.save(os.path.join(a.out, 'frames.png'))
prev = Image.new('RGBA', (sheet.width * 6, sheet.height * 6), (143, 168, 120, 255))
prev.alpha_composite(sheet.resize((sheet.width * 6, sheet.height * 6), Image.NEAREST))
prev.save(os.path.join(a.out, 'preview_x6.png'))
json.dump({'frameWidth': a.w, 'frameHeight': a.h, 'cols': a.cols, 'rows': a.rows, 'colors': a.colors, 'source': os.path.basename(a.image)}, open(os.path.join(a.out, 'frames.json'), 'w'), indent=1)
print('ok', a.cols * a.rows, 'frames,', a.w, 'x', a.h, '->', a.out)
