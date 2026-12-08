#!/usr/bin/env python3
# Assemble l'app « Me » à partir des sources (app_src.html + me_app.js + me_sync.js) :
#   index.html          -> version web / PWA (police du système, icônes et JS de l'app intégrés)
#   www/index.html      -> app iPhone (Capacitor) : même app + runtime Capacitor et plugins natifs intégrés
#   mac/web/index.html  -> app Mac (WebKit + Swift, voir mac/) : même app, sans service worker ni manifest
import re, sys, os, shutil, json
HERE = os.path.dirname(os.path.abspath(__file__))

appjs = open(os.path.join(HERE, 'me_app.js'), encoding='utf-8').read()
syncjs = open(os.path.join(HERE, 'me_sync.js'), encoding='utf-8').read()
appjs += '\n' + open(os.path.join(HERE, 'me_extra.js'), encoding='utf-8').read()
sql = open(os.path.join(HERE, 'supabase', 'me_sync.sql'), encoding='utf-8').read()
if syncjs.count('__SY_SQL__') != 1:
    sys.exit('__SY_SQL__ placeholder missing in me_sync.js')
syncjs = syncjs.replace('__SY_SQL__', json.dumps(sql, ensure_ascii=False).replace('</', '<\\/'))
# démarrage : l'app Mac restaure d'abord ses données depuis le disque si besoin
full_js = appjs + '\n' + syncjs + '\n(MAC?macBoot():boot());\n'
if '</script' in full_js.lower():
    sys.exit('unexpected </script> in app JS')

src = open(os.path.join(HERE, 'app_src.html'), encoding='utf-8').read()
out = src.replace('__APP_JS__', full_js)
if '__APP_JS__' in out:
    sys.exit('placeholder left unreplaced!')
open(os.path.join(HERE, 'index.html'), 'w', encoding='utf-8').write(out)
print('index.html written:', len(out), 'chars (js', len(full_js), ')')

# pas de manifest / icônes web / service worker dans les apps natives
no_web = lambda html: re.sub(r'<link rel="(manifest|apple-touch-icon|icon)"[^>]*>\n?', '', html)

# ---- app iPhone (Capacitor) ----
NATIVE_LIBS = [
    'node_modules/@capacitor/core/dist/capacitor.js',
    'node_modules/@capacitor/app/dist/plugin.js',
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
native = no_web(out.replace(marker, '<script>\n' + '\n;\n'.join(libs) + '\n</script>\n' + marker, 1))
www = os.path.join(HERE, 'www')
if os.path.isdir(www):
    shutil.rmtree(www)
os.makedirs(www)
open(os.path.join(www, 'index.html'), 'w', encoding='utf-8').write(native)
print('www/index.html written:', len(native), 'chars (+ Capacitor runtime', sum(len(l) for l in libs), ')')

# ---- app Mac ----
macweb = os.path.join(HERE, 'mac', 'web')
os.makedirs(macweb, exist_ok=True)
macout = no_web(out)
open(os.path.join(macweb, 'index.html'), 'w', encoding='utf-8').write(macout)
print('mac/web/index.html written:', len(macout), 'chars')

# ---- pdf.js (import de livres) : copié dans les deux bundles natifs ; le web lit vendor/ à la racine ----
for _dst in [os.path.join(www, 'vendor'), os.path.join(macweb, 'vendor')]:
    os.makedirs(_dst, exist_ok=True)
    for _f in ['pdf.min.js', 'pdf.worker.min.js']:
        shutil.copy(os.path.join(HERE, 'vendor', _f), os.path.join(_dst, _f))
print('pdf.js copié dans www/vendor et mac/web/vendor')

