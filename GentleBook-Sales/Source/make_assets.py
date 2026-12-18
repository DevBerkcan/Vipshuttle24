"""Builds device mockups, QR codes and logo PNGs for the GentleBook sales decks.

Input:  raw Playwright screenshots of a LOCAL demo installation with fictitious data
        (SHOTS dir), brand SVG/PNG files from the gentlebook-website repo (BRAND dir).
Output: GentleBook-Sales/Assets/{Mockups,Screenshots,QR-Codes,Logos}
"""
import os, shutil, sys
from PIL import Image, ImageDraw, ImageFilter
import qrcode

SHOTS = sys.argv[1] if len(sys.argv) > 1 else "/tmp/claude-0/s/614580420806/scratchpad/shots"
BRAND = sys.argv[2] if len(sys.argv) > 2 else "/home/user/devberkcan/gentlebook-website/public/brand/png"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "Assets")
MOCK, SCR, QR, LOGO = (os.path.join(OUT, d) for d in ("Mockups", "Screenshots", "QR-Codes", "Logos"))
for d in (MOCK, SCR, QR, LOGO):
    os.makedirs(d, exist_ok=True)

INK = (20, 22, 43)


def rounded(img, r):
    m = Image.new("L", img.size, 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, img.width - 1, img.height - 1], r, fill=255)
    out = img.convert("RGBA")
    out.putalpha(m)
    return out


def with_shadow(img, blur=60, offset=30, opacity=70, pad=110):
    W, H = img.width + pad * 2, img.height + pad * 2
    canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    a = img.split()[-1].point(lambda v: v * opacity // 100)
    sh.paste((11, 12, 26, 255), (pad, pad + offset), a)
    sh = sh.filter(ImageFilter.GaussianBlur(blur))
    canvas.alpha_composite(sh)
    canvas.alpha_composite(img, (pad, pad))
    return canvas


def phone(src, crop_h=None, name=None):
    s = Image.open(src).convert("RGB")
    if crop_h:
        s = s.crop((0, 0, s.width, min(crop_h, s.height)))
    # iPhone 14 Pro ratio 1179 x 2556
    target_h = int(s.width * 2556 / 1179)
    if s.height < target_h:
        bg = Image.new("RGB", (s.width, target_h), s.getpixel((s.width // 2, s.height - 2)))
        bg.paste(s, (0, 0)); s = bg
    else:
        s = s.crop((0, 0, s.width, target_h))
    # status bar area: add 140px on top with screen top colour
    sb = 150
    top = Image.new("RGB", (s.width, s.height + sb), s.getpixel((s.width // 2, 4)))
    top.paste(s, (0, sb)); s = top.crop((0, 0, s.width, target_h))
    d = ImageDraw.Draw(s)
    lum = sum(s.getpixel((60, 60))) / 3
    fg = (255, 255, 255) if lum < 130 else (20, 22, 43)
    from PIL import ImageFont
    f = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 46)
    d.text((110, 52), "9:41", font=f, fill=fg)
    # battery + signal glyphs
    x = s.width - 250
    for i, hgt in enumerate((14, 22, 30, 38)):
        d.rounded_rectangle([x + i * 16, 92 - hgt, x + i * 16 + 10, 92], 3, fill=fg)
    d.rounded_rectangle([s.width - 170, 58, s.width - 90, 94], 9, outline=fg, width=4)
    d.rounded_rectangle([s.width - 164, 64, s.width - 110, 88], 5, fill=fg)
    screen = rounded(s, 150)
    bez = 46
    body = Image.new("RGBA", (screen.width + bez * 2, screen.height + bez * 2), (0, 0, 0, 0))
    ImageDraw.Draw(body).rounded_rectangle([0, 0, body.width - 1, body.height - 1], 190, fill=(17, 17, 22, 255))
    ImageDraw.Draw(body).rounded_rectangle([6, 6, body.width - 7, body.height - 7], 186, outline=(70, 70, 80, 255), width=4)
    body.alpha_composite(screen, (bez, bez))
    # dynamic island
    iw, ih = 360, 104
    ImageDraw.Draw(body).rounded_rectangle([(body.width - iw) // 2, bez + 34, (body.width + iw) // 2, bez + 34 + ih], 52, fill=(0, 0, 0, 255))
    out = with_shadow(body, blur=70, offset=40, opacity=55, pad=140)
    out = out.resize((out.width // 2, out.height // 2), Image.LANCZOS)
    out.save(os.path.join(MOCK, name), optimize=True)


def browser(src, name, crop=None):
    s = Image.open(src).convert("RGB")
    if crop:
        s = s.crop(crop)
    bar = 92
    W, H = s.width, s.height + bar
    win = Image.new("RGB", (W, H), (236, 235, 242))
    d = ImageDraw.Draw(win)
    for i, c in enumerate(((255, 95, 87), (254, 188, 46), (40, 200, 64))):
        d.ellipse([40 + i * 52, 30, 40 + i * 52 + 30, 60], fill=c)
    d.rounded_rectangle([W // 2 - 330, 22, W // 2 + 330, 70], 24, fill=(255, 255, 255))
    win.paste(s, (0, bar))
    win = rounded(win, 34)
    ImageDraw.Draw(win).rounded_rectangle([0, 0, W - 1, H - 1], 34, outline=(200, 200, 212, 255), width=3)
    out = with_shadow(win, blur=60, offset=36, opacity=45, pad=120)
    out = out.resize((out.width // 2, out.height // 2), Image.LANCZOS)
    out.save(os.path.join(MOCK, name), optimize=True)


def crop_save(src, box, name, scale=1.0):
    s = Image.open(src).convert("RGB").crop(box)
    if scale != 1.0:
        s = s.resize((int(s.width * scale), int(s.height * scale)), Image.LANCZOS)
    s = rounded(s, 28)
    with_shadow(s, blur=40, offset=22, opacity=40, pad=80).save(os.path.join(MOCK, name), optimize=True)


P = lambda n: os.path.join(SHOTS, n)

# ---- phones
phone(P("probe-studio-mila.png"), name="phone-linkpage-mila.png")
phone(P("probe-noir-barber.png"), name="phone-linkpage-barber.png")
phone(P("probe-atelier-belle.png"), name="phone-linkpage-beauty.png")
phone(P("probe-black-lotus.png"), name="phone-linkpage-tattoo.png")
phone(P("wiz-studio-mila-2.png"), name="phone-step1-service.png")
phone(P("wiz-studio-mila-4.png"), name="phone-step2-staff.png")
phone(P("wiz-studio-mila-9.png"), name="phone-step3-time.png")
phone(P("wiz-studio-mila-12.png"), name="phone-step4-confirmed.png")
phone(P("pass-laura-full.png"), name="phone-studio-pass.png")
phone(P("walkin-noir.png"), name="phone-walkin.png")
phone(P("walkin-ticket.png"), name="phone-walkin-ticket.png")
phone(P("anfrage-lotus.png"), name="phone-tattoo-request.png")
phone(P("finder-1.png"), name="phone-service-finder.png")

# ---- browser windows (admin, 2880x1800 raw)
browser(P("studio-mila_admin_dashboard.png"), "browser-dashboard.png")
browser(P("studio-mila_admin_calendar_Woche_Nächster.png"), "browser-calendar-week.png")
browser(P("studio-mila_admin_customers.png"), "browser-customers.png")
browser(P("studio-mila_admin_links.png"), "browser-branding-editor.png")
browser(P("studio-mila_admin_tracking.png"), "browser-statistics.png")
browser(P("noir-barber_admin_walk-in.png"), "browser-walkin-admin.png")
browser(P("atelier-belle_admin_nisv.png"), "browser-nisv.png")

# ---- zoomed details
crop_save(P("studio-mila_admin_dashboard.png"), (560, 500, 2790, 820), "zoom-dashboard-kpis.png")
crop_save(P("studio-mila_admin_dashboard.png"), (560, 1290, 2030, 1800), "zoom-dashboard-today.png")

# ---- raw screenshots (for reuse)
for f in os.listdir(SHOTS):
    if f.endswith(".png") and not f.startswith(("probe-grid", "wiz-grid", "admin-grid", "grid", "login")):
        shutil.copy(P(f), os.path.join(SCR, f))

# ---- QR codes
for name, url in {"qr-testzugang.png": "https://www.gentlebook.de/register",
                  "qr-website.png": "https://www.gentlebook.de/"}.items():
    q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=20, border=2)
    q.add_data(url); q.make(fit=True)
    q.make_image(fill_color="#14162B", back_color="white").save(os.path.join(QR, name))

# ---- logos
for f in ("gentlebook-mark-512.png", "gentlebook-mark-white-512.png", "app-icon-512.png"):
    shutil.copy(os.path.join(BRAND, f), os.path.join(LOGO, f))
svg = os.path.join(BRAND, "..", "svg")
for f in os.listdir(svg):
    shutil.copy(os.path.join(svg, f), os.path.join(LOGO, f))
print("assets ok")
