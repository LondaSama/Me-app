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
