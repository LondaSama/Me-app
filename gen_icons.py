#!/usr/bin/env python3
# Pure-python PNG icon generator (no Pillow). Draws the "Me" focus ring.
import zlib, struct, math, sys

def write_png(path, size, ss=3):
    bg = (10, 10, 11)          # --bg encre
    acc = (255, 107, 61)       # --acc orange
    ink = (245, 244, 242)
    # ss = supersampling (anticrénelage)
    cx = cy = size / 2.0
    R = size * 0.325           # ring outer radius
    th = size * 0.085          # ring thickness
    dotR = size * 0.052        # small accent dot (top of ring)
    # dot sits on the ring at -60deg (upper right), like a gauge progress head
    ang = math.radians(-60)
    dx = cx + R * math.cos(ang) * 0 + (R - th/2) * math.cos(ang)
    dy = cy + (R - th/2) * math.sin(ang)
    raw = bytearray()
    for y in range(size):
        raw.append(0)  # filter type 0
        for x in range(size):
            r = g = b = 0.0
            cov_ring = 0.0
            cov_dot = 0.0
            for sy in range(ss):
                for sx in range(ss):
                    px = x + (sx + 0.5) / ss
                    py = y + (sy + 0.5) / ss
                    d = math.hypot(px - cx, py - cy)
                    # ring: between R-th and R, but leave a gap at bottom (gauge style) from 70deg..110deg
                    if (R - th) <= d <= R:
                        a = math.degrees(math.atan2(py - cy, px - cx))
                        if not (70 <= a <= 110):   # gap at bottom
                            cov_ring += 1
                    dd = math.hypot(px - dx, py - dy)
                    if dd <= dotR:
                        cov_dot += 1
            n = ss * ss
            cov_ring /= n
            cov_dot /= n
            cr, cg, cb = bg
            if cov_ring > 0:
                cr = bg[0]*(1-cov_ring) + acc[0]*cov_ring
                cg = bg[1]*(1-cov_ring) + acc[1]*cov_ring
                cb = bg[2]*(1-cov_ring) + acc[2]*cov_ring
            if cov_dot > 0:
                cr = cr*(1-cov_dot) + ink[0]*cov_dot
                cg = cg*(1-cov_dot) + ink[1]*cov_dot
                cb = cb*(1-cov_dot) + ink[2]*cov_dot
            raw += bytes((int(cr), int(cg), int(cb)))
    def chunk(typ, data):
        c = struct.pack('>I', len(data)) + typ + data
        return c + struct.pack('>I', zlib.crc32(typ + data) & 0xffffffff)
    ihdr = struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0)  # 8-bit RGB
    png = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', ihdr) + chunk(b'IDAT', zlib.compress(bytes(raw), 9)) + chunk(b'IEND', b'')
    open(path, 'wb').write(png)
    print('wrote', path, size)

def write_solid(path, w, h, rgb):
    # écran de lancement : aplat de la couleur de fond de l'app (transition sans flash blanc)
    row = b'\x00' + bytes(rgb) * w
    def chunk(typ, data):
        c = struct.pack('>I', len(data)) + typ + data
        return c + struct.pack('>I', zlib.crc32(typ + data) & 0xffffffff)
    ihdr = struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0)
    png = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', ihdr) + chunk(b'IDAT', zlib.compress(row * h, 9)) + chunk(b'IEND', b'')
    open(path, 'wb').write(png)
    print('wrote', path, w, 'x', h)

def write_mac_icon(path, size=1024):
    # icône macOS : « squircle » sombre avec ombre douce (transparent autour), anneau orange à bouts ronds + point
    S = size / 1024.0
    cx = cy = size / 2.0
    half, rad = 412 * S, 185 * S               # grille d'icône macOS : 824 px sur 1024
    R, th = 824 * S * 0.325, 824 * S * 0.085
    rm = R - th / 2                            # rayon au milieu du trait
    dotR = 824 * S * 0.052
    acc, ink = (255, 107, 61), (245, 244, 242)
    top, bot = (32, 32, 36), (10, 10, 12)
    e = [(cx + rm * math.cos(math.radians(a)), cy + rm * math.sin(math.radians(a))) for a in (70, 110)]
    da = math.radians(-60)
    dcx, dcy = cx + rm * math.cos(da), cy + rm * math.sin(da)
    blur, sh_dy = 26 * S, 12 * S
    def box(px, py):                           # distance signée au rectangle arrondi
        qx, qy = abs(px - cx) - (half - rad), abs(py - cy) - (half - rad)
        return math.hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - rad
    cl = lambda v: 0.0 if v < 0 else (1.0 if v > 1 else v)
    raw = bytearray()
    for y in range(size):
        raw.append(0)
        py = y + 0.5
        t = cl((py - (cy - half)) / (2 * half))
        bg = tuple(top[k] * (1 - t) + bot[k] * t for k in range(3))
        for x in range(size):
            px = x + 0.5
            d = box(px, py)
            body = cl(0.5 - d)
            shadow = 0.34 * cl((blur - box(px, py - sh_dy)) / (2 * blur))
            if body <= 0:
                raw += bytes((0, 0, 0, int(255 * shadow)))
                continue
            r, g, b = bg
            if -2.5 * S < d:                   # liseré clair très discret sur le bord
                k = 0.07
                r, g, b = r + (255 - r) * k, g + (255 - g) * k, b + (255 - b) * k
            dx, dy = px - cx, py - cy
            dist = math.hypot(dx, dy)
            if dist < R + 2 + dotR:
                a = math.degrees(math.atan2(dy, dx))
                if 70 <= a <= 110:
                    dr = min(math.hypot(px - e[0][0], py - e[0][1]), math.hypot(px - e[1][0], py - e[1][1])) - th / 2
                else:
                    dr = abs(dist - rm) - th / 2
                cov = cl(0.5 - dr)
                if cov > 0:
                    r, g, b = r + (acc[0] - r) * cov, g + (acc[1] - g) * cov, b + (acc[2] - b) * cov
                cov = cl(0.5 - (math.hypot(px - dcx, py - dcy) - dotR))
                if cov > 0:
                    r, g, b = r + (ink[0] - r) * cov, g + (ink[1] - g) * cov, b + (ink[2] - b) * cov
            # bord anticrénelé : on mélange avec l'ombre dessous
            alpha = body + shadow * (1 - body)
            raw += bytes((int(r), int(g), int(b), int(255 * alpha)))
    def chunk(typ, data):
        c = struct.pack('>I', len(data)) + typ + data
        return c + struct.pack('>I', zlib.crc32(typ + data) & 0xffffffff)
    ihdr = struct.pack('>IIBBBBB', size, size, 8, 6, 0, 0, 0)  # 8-bit RGBA
    png = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', ihdr) + chunk(b'IDAT', zlib.compress(bytes(raw), 9)) + chunk(b'IEND', b'')
    open(path, 'wb').write(png)
    print('wrote', path, size)

if len(sys.argv) > 1 and sys.argv[1] == '--mac':
    # app Mac : mac/AppIcon.icns (toutes les tailles, via les outils sips/iconutil de macOS)
    import os, subprocess, shutil, tempfile
    here = os.path.dirname(os.path.abspath(__file__))
    tmp = tempfile.mkdtemp()
    src = os.path.join(tmp, 'icon-1024.png')
    write_mac_icon(src)
    iconset = os.path.join(tmp, 'AppIcon.iconset')
    os.makedirs(iconset)
    for s in (16, 32, 128, 256, 512):
        for scale in (1, 2):
            px = s * scale
            name = 'icon_%dx%d%s.png' % (s, s, '@2x' if scale == 2 else '')
            subprocess.run(['sips', '-z', str(px), str(px), src, '--out', os.path.join(iconset, name)], check=True, capture_output=True)
    subprocess.run(['iconutil', '-c', 'icns', iconset, '-o', os.path.join(here, 'mac', 'AppIcon.icns')], check=True)
    shutil.copy(src, os.path.join(here, 'mac', 'AppIcon-1024.png'))
    shutil.rmtree(tmp)
    print('wrote mac/AppIcon.icns')
    sys.exit(0)

base = sys.argv[1] if len(sys.argv) > 1 else '.'
for s in (180, 192, 512):
    write_png(base + '/icon-%d.png' % s, s)

# app iPhone (Capacitor) : icône 1024 (RVB, sans transparence) + écran de lancement sombre
ios = base + '/ios/App/App/Assets.xcassets'
import os
if os.path.isdir(ios):
    write_png(ios + '/AppIcon.appiconset/AppIcon-512@2x.png', 1024, ss=2)
    for name in ('splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png'):
        write_solid(ios + '/Splash.imageset/' + name, 2732, 2732, (10, 10, 11))
