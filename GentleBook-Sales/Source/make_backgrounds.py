"""Gradient/glow backgrounds in GentleBook brand colours (4:3 and 16:9)."""
import os
from PIL import Image, ImageDraw, ImageFilter
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "Assets", "Mockups")

def glow(size, base, blobs, blur):
    W, H = size
    im = Image.new("RGB", (W, H), base)
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for (cx, cy, r, col) in blobs:
        d.ellipse([cx * W - r * W, cy * H - r * W, cx * W + r * W, cy * H + r * W], fill=col)
    layer = layer.filter(ImageFilter.GaussianBlur(blur))
    im.paste(layer, (0, 0), layer)
    return im

for tag, size in (("43", (2000, 1500)), ("169", (2667, 1500))):
    glow(size, (11, 12, 26), [(0.82, 0.18, 0.30, (99, 85, 228, 150)), (0.95, 0.85, 0.22, (23, 163, 152, 110)), (0.05, 1.0, 0.18, (99, 85, 228, 70))], 260).save(f"{OUT}/bg-dark-{tag}.png")
    glow(size, (255, 255, 255), [(1.0, 0.0, 0.22, (99, 85, 228, 40)), (0.0, 1.0, 0.16, (23, 163, 152, 28))], 220).save(f"{OUT}/bg-light-{tag}.png")
    glow(size, (247, 246, 252), [(0.5, 0.5, 0.35, (99, 85, 228, 26))], 260).save(f"{OUT}/bg-soft-{tag}.png")
# team photos
src = "/home/user/devberkcan/gentlebook-website/public"
for n in ("berkcan", "medin"):
    im = Image.open(f"{src}/{n}.webp").convert("RGB")
    s = min(im.size); im = im.crop(((im.width - s) // 2, 0, (im.width + s) // 2, s)).resize((600, 600))
    m = Image.new("L", im.size, 0); ImageDraw.Draw(m).ellipse([0, 0, 599, 599], fill=255)
    im.putalpha(m); im.save(f"{OUT}/team-{n}.png")
print("ok")
