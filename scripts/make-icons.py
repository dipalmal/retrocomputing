#!/usr/bin/env python3
"""Draw the Retro Attic PWA icons from scratch (needs Pillow)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "icons"
FONT_PIXEL = ROOT / "fonts" / "Silkscreen-Bold.ttf"

BG = (11, 16, 13)
BEIGE = (231, 218, 192)
BEIGE_DIM = (156, 140, 112)
BEIGE_DARK = (66, 57, 44)
SCREEN = (7, 18, 13)
PHOSPHOR = (104, 240, 160)
RAINBOW = [(230, 57, 70), (247, 127, 0), (252, 191, 73), (82, 183, 136), (58, 134, 255), (123, 44, 191)]


def font(size):
    return ImageFont.truetype(str(FONT_PIXEL), size)


def rounded(draw, box, radius, fill=None, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def draw_icon(size, maskable=False):
    S = 1024
    img = Image.new("RGB", (S, S), BG)
    # soft phosphor halo behind the tube
    glow = Image.new("RGB", (S, S), BG)
    gd = ImageDraw.Draw(glow)
    gd.ellipse((220, 130, 804, 714), fill=(16, 52, 36))
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    img = Image.blend(img, glow, 0.75)
    d = ImageDraw.Draw(img)

    # faint attic floor line
    d.rectangle((0, 836, S, 844), fill=(22, 33, 27))
    for x in range(80, S, 112):
        d.rectangle((x, 820, x + 5, 836), fill=(24, 38, 31))

    # monitor geometry (scaled in for maskable safe zone)
    scale = 0.78 if maskable else 1.0
    cx, cy = S / 2, S / 2 - 6

    def R(x0, y0, x1, y1):
        return (cx + (x0 - S / 2) * scale, cy + (y0 - S / 2) * scale,
                cx + (x1 - S / 2) * scale, cy + (y1 - S / 2) * scale)

    # shadow under monitor
    shadow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.rounded_rectangle(R(174, 760, 850, 866), radius=int(50 * scale), fill=(0, 0, 0, 160))
    shadow = shadow.filter(ImageFilter.GaussianBlur(26))
    img.paste(shadow, (0, 0), shadow)
    d = ImageDraw.Draw(img)

    # stand neck + foot
    rounded(d, R(430, 676, 594, 800), int(24 * scale), fill=BEIGE_DIM, outline=BEIGE_DARK, width=max(2, int(8 * scale)))
    rounded(d, R(322, 780, 702, 850), int(34 * scale), fill=BEIGE, outline=BEIGE_DARK, width=max(2, int(8 * scale)))

    # monitor shell: shadow, body, highlight
    shell = R(158, 128, 866, 706)
    rounded(d, (shell[0], shell[1] + 14 * scale, shell[2], shell[3] + 14 * scale), int(86 * scale), fill=(0, 0, 0))
    rounded(d, shell, int(86 * scale), fill=BEIGE, outline=BEIGE_DARK, width=max(2, int(10 * scale)))
    rounded(d, R(188, 154, 836, 188), int(18 * scale), fill=(245, 236, 218))
    # subtle shading at the bottom of the shell
    rounded(d, R(170, 640, 854, 696), int(30 * scale), fill=(208, 192, 164))

    # tube bezel + screen
    bezel = R(220, 196, 804, 628)
    rounded(d, bezel, int(58 * scale), fill=BEIGE_DARK)
    screen = R(248, 222, 776, 602)
    rounded(d, screen, int(42 * scale), fill=(4, 10, 8))
    rounded(d, R(262, 236, 762, 588), int(34 * scale), fill=SCREEN)

    # screen glow and scanlines
    scr_w = screen[2] - screen[0]
    scr_h = screen[3] - screen[1]
    scan = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    scd = ImageDraw.Draw(scan)
    y = screen[1] + 6 * scale
    while y < screen[3] - 6 * scale:
        scd.rectangle((screen[0] + 14 * scale, y, screen[2] - 14 * scale, y + 4 * scale), fill=(0, 0, 0, 54))
        y += 14 * scale
    mask = Image.new("L", (S, S), 0)
    ImageDraw.Draw(mask).rounded_rectangle(screen, radius=int(42 * scale), fill=255)
    img.paste(Image.alpha_composite(img.convert("RGBA"), scan).convert("RGB"), (0, 0), mask)
    d = ImageDraw.Draw(img)

    # prompt text in pixel type, with a soft phosphor halo
    text = "READY"
    fsize = int(118 * scale)
    f = font(fsize)
    bbox = d.textbbox((0, 0), text, font=f)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    tx = screen[0] + (scr_w - tw) / 2 - bbox[0]
    ty = screen[1] + scr_h * 0.30 - bbox[1]
    halo = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    hd = ImageDraw.Draw(halo)
    hd.text((tx, ty), text, font=f, fill=PHOSPHOR + (255,))
    halo = halo.filter(ImageFilter.GaussianBlur(int(18 * scale)))
    img.paste(Image.alpha_composite(img.convert("RGBA"), halo).convert("RGB"), (0, 0))
    d = ImageDraw.Draw(img)
    d.text((tx, ty), text, font=f, fill=(176, 255, 206))

    # prompt chevron + block cursor
    gy = screen[1] + scr_h * 0.58
    f2 = font(int(86 * scale))
    d.text((screen[0] + scr_w * 0.20, gy), ">", font=f2, fill=PHOSPHOR)
    cur_w = int(64 * scale)
    cur_h = int(60 * scale)
    cur_x = screen[0] + scr_w * 0.20 + tw * 0.30
    d.rectangle((cur_x, gy + cur_h * 0.52, cur_x + cur_w, gy + cur_h * 1.20), fill=PHOSPHOR)

    # rainbow stripe on the chin + power LED
    bar_box = R(336, 646, 636, 676)
    bar_x0, bar_x1 = bar_box[0], bar_box[2]
    n = len(RAINBOW)
    seg = (bar_x1 - bar_x0) / n
    bar_y0 = R(0, 646, 0, 0)[1]
    bar_y1 = R(0, 678, 0, 0)[1]
    for i, col in enumerate(RAINBOW):
        d.rectangle((bar_x0 + i * seg, bar_y0, bar_x0 + (i + 1) * seg + 1, bar_y1), fill=col)
    led_x, led_y = R(766, 661, 766, 661)[0], R(0, 661, 0, 0)[1]
    led_r = 13 * scale
    d.ellipse((led_x - led_r, led_y - led_r, led_x + led_r, led_y + led_r), fill=(64, 224, 128))
    d.ellipse((led_x - led_r * 0.45, led_y - led_r * 0.45, led_x + led_r * 0.1, led_y + led_r * 0.1), fill=(190, 255, 214))

    return img.resize((size, size), Image.LANCZOS)


def main():
    OUT.mkdir(exist_ok=True)
    # Draw once at 1024, then downsample to the sizes we ship.
    full = draw_icon(1024, maskable=False)
    full.resize((512, 512), Image.LANCZOS).save(OUT / "icon-512.png")
    full.resize((192, 192), Image.LANCZOS).save(OUT / "icon-192.png")
    full.resize((180, 180), Image.LANCZOS).save(OUT / "apple-touch-icon.png")
    full.resize((32, 32), Image.LANCZOS).save(OUT / "favicon-32.png")
    mask = draw_icon(1024, maskable=True)
    mask.resize((512, 512), Image.LANCZOS).save(OUT / "icon-maskable-512.png")
    print("Wrote icons:", ", ".join(sorted(p.name for p in OUT.glob("*.png"))))


if __name__ == "__main__":
    main()
