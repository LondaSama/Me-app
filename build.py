#!/usr/bin/env python3
# Assemble l'app « Me » :
#   index.html      -> version web / PWA (police Clash + icônes + JS de l'app)
#   www/index.html  -> version app iPhone (Capacitor) : même app + runtime Capacitor et plugins natifs intégrés
import re, sys, os, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
PROTO = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', 'cap_extracted', 'cap', 'prototype', 'index.html')

proto = open(PROTO, encoding='utf-8').read()
m = re.search(r'src:url\((data:font/ttf;base64,[A-Za-z0-9+/=]+)\)', proto)
if not m:
    sys.exit('font not found in prototype')
font = m.group(1)

# IC icon dict: text from 'const IC=' up to 'function svg('
i = proto.index('const IC=')
j = proto.index('function svg(', i)
ic_literal = proto[i:j].strip()        # ends with '};'

appjs = open(os.path.join(HERE, 'me_app.js'), encoding='utf-8').read()
full_js = ic_literal + '\n' + appjs

src = open(os.path.join(HERE, 'app_src.html'), encoding='utf-8').read()
out = src.replace('__FONT__', font).replace('__APP_JS__', full_js)
if '__FONT__' in out or '__APP_JS__' in out:
    sys.exit('placeholder left unreplaced!')
open(os.path.join(HERE, 'index.html'), 'w', encoding='utf-8').write(out)
print('index.html written:', len(out), 'chars (font', len(font), 'js', len(full_js), ')')

# ---- version native (Capacitor) ----
NATIVE_LIBS = [
    'node_modules/@capacitor/core/dist/capacitor.js',
    'node_modules/@capacitor/status-bar/dist/plugin.js',
    'node_modules/@capacitor/local-notifications/dist/plugin.js',
    'node_modules/@capacitor/haptics/dist/plugin.js',
    'node_modules/@capacitor/keyboard/dist/plugin.js',
    'node_modules/@capacitor/preferences/dist/plugin.js',
]
libs = []
for rel in NATIVE_LIBS:
    code = open(os.path.join(HERE, rel), encoding='utf-8').read()
    code = re.sub(r'^//# sourceMappingURL=.*$', '', code, flags=re.M)
    if '</script' in code.lower():
        sys.exit('unexpected </script> in ' + rel)
    libs.append(code.strip())
marker = '<script>\n' + full_js
if out.count(marker) != 1:
    sys.exit('app script marker not found')
native = out.replace(marker, '<script>\n' + '\n;\n'.join(libs) + '\n</script>\n' + marker, 1)
# pas de manifest / icônes web / service worker dans l'app native
native = re.sub(r'<link rel="(manifest|apple-touch-icon|icon)"[^>]*>\n?', '', native)
www = os.path.join(HERE, 'www')
if os.path.isdir(www):
    shutil.rmtree(www)
os.makedirs(www)
open(os.path.join(www, 'index.html'), 'w', encoding='utf-8').write(native)
print('www/index.html written:', len(native), 'chars (+ Capacitor runtime', sum(len(l) for l in libs), ')')
